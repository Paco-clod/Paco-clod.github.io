import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, RefreshCw, Rss, WifiOff } from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  link: string;
  description: string;
  pubDate: string;
  source: string;
  category: CategoryKey;
}

type CategoryKey = "ai" | "cyber" | "tech" | "finance";
type FilterKey = "all" | CategoryKey;

interface FeedConfig {
  category: CategoryKey;
  source: string;
  rssUrl: string;
}

const FEEDS: FeedConfig[] = [
  {
    category: "ai",
    source: "TechCrunch AI",
    rssUrl: "https://techcrunch.com/category/artificial-intelligence/feed/",
  },
  {
    category: "ai",
    source: "ActuIA",
    rssUrl: "https://www.actuia.com/feed/",
  },
  {
    category: "ai",
    source: "Blog du Modérateur",
    rssUrl: "https://www.blogdumoderateur.com/ia/feed/",
  },
  {
    category: "ai",
    source: "Le Monde Informatique",
    rssUrl: "https://www.lemondeinformatique.fr/flux-rss/thematique/big-data/rss.xml",
  },
  {
    category: "cyber",
    source: "The Hacker News",
    rssUrl: "https://feeds.feedburner.com/TheHackersNews",
  },
  {
    category: "tech",
    source: "The Verge",
    rssUrl: "https://www.theverge.com/rss/index.xml",
  },
  {
    category: "finance",
    source: "CoinDesk",
    rssUrl: "https://www.coindesk.com/arc/outboundfeeds/rss/",
  },
  {
    category: "finance",
    source: "Cointelegraph",
    rssUrl: "https://cointelegraph.com/rss",
  },
  {
    category: "finance",
    source: "CNBC Markets",
    rssUrl: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664",
  },
];

interface ResourceLink {
  label: string;
  url: string;
}

interface ResourceGroup {
  title: string;
  icon: typeof Rss;
  links: ResourceLink[];
}

const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    title: "Newsletters",
    icon: Rss,
    links: [
      { label: "TLDR AI", url: "https://tldr.tech/ai" },
      { label: "TLDR Data", url: "https://tldr.tech/data" },
      { label: "The Batch", url: "https://www.deeplearning.ai/the-batch/" },
      { label: "Ahead of AI", url: "https://magazine.sebastianraschka.com/" },
    ],
  },
  {
    title: "Recherche & Code",
    icon: Rss,
    links: [
      { label: "Hugging Face Daily Papers", url: "https://huggingface.co/papers" },
      { label: "Papers with Code", url: "https://paperswithcode.com/" },
      { label: "GitHub Trending Python", url: "https://github.com/trending/python" },
    ],
  },
  {
    title: "Ingénierie & MLOps",
    icon: Rss,
    links: [
      { label: "Databricks Blog", url: "https://www.databricks.com/blog" },
      { label: "Snowflake Engineering", url: "https://www.snowflake.com/en/engineering-blog/" },
      { label: "Netflix TechBlog", url: "https://netflixtechblog.com/" },
      { label: "Uber Engineering", url: "https://www.uber.com/blog/engineering/" },
      { label: "MLOps Community", url: "https://mlops.community/" },
    ],
  },
  {
    title: "Blockchain, Trading & Finance",
    icon: Rss,
    links: [
      { label: "CoinDesk", url: "https://www.coindesk.com/" },
      { label: "Cointelegraph", url: "https://cointelegraph.com/" },
      { label: "TradingView News", url: "https://www.tradingview.com/news/" },
      { label: "ZoneBourse", url: "https://www.zonebourse.com/actualite-bourse/" },
    ],
  },
];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "ai", label: "IA & Big Data" },
  { key: "cyber", label: "Cybersécurité" },
  { key: "tech", label: "Technologie" },
  { key: "finance", label: "Blockchain & Finance" },
];

const CATEGORY_LABELS: Record<CategoryKey, string> = {
  ai: "IA & Big Data",
  cyber: "Cybersécurité",
  tech: "Technologie",
  finance: "Blockchain & Finance",
};

const CATEGORY_STYLES: Record<CategoryKey, string> = {
  ai: "bg-blue-50 text-blue-900 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800",
  cyber: "bg-slate-100 text-slate-700 ring-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  tech: "bg-indigo-50 text-indigo-900 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800",
  finance: "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-800",
};

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

interface Rss2JsonItem {
  title?: string;
  link?: string;
  pubDate?: string;
  description?: string;
}

interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

async function fetchFeed(feed: FeedConfig): Promise<NewsArticle[]> {
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.rssUrl)}`;
  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = (await response.json()) as Rss2JsonResponse;
  if (data.status !== "ok" || !Array.isArray(data.items)) {
    throw new Error("Flux invalide");
  }
  return data.items
    .filter((item) => item.title && item.link)
    .slice(0, 12)
    .map((item, index) => ({
      id: `${feed.source}-${index}-${item.link}`,
      title: stripHtml(item.title ?? ""),
      link: item.link ?? "",
      description: stripHtml(item.description ?? ""),
      pubDate: item.pubDate ?? "",
      source: feed.source,
      category: feed.category,
    }));
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return dateFormatter.format(date);
}

function ArticleCard({ article }: { article: NewsArticle }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ring-1 ${CATEGORY_STYLES[article.category]}`}>
          {CATEGORY_LABELS[article.category]}
        </span>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{article.source}</span>
        {article.pubDate && (
          <time className="ml-auto text-xs text-slate-400 dark:text-slate-500" dateTime={article.pubDate}>
            {formatDate(article.pubDate)}
          </time>
        )}
      </div>
      <h3 className="mt-3 line-clamp-3 text-base font-bold leading-snug text-slate-900 dark:text-slate-100">
        {article.title}
      </h3>
      {article.description && (
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {article.description}
        </p>
      )}
      <a
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-blue-900 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        href={article.link}
        rel="noopener noreferrer"
        target="_blank"
      >
        Lire l&apos;article <ArrowUpRight size={15} />
      </a>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex gap-2">
        <div className="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-5 w-24 rounded-full bg-slate-100 dark:bg-slate-800" />
      </div>
      <div className="mt-4 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-3 w-full rounded bg-slate-100 dark:bg-slate-800" />
      <div className="mt-2 h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
    </div>
  );
}

/** News page aggregating public RSS feeds client-side via rss2json (no backend, no storage). */
function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");

  const loadFeeds = useCallback(async (isRefresh: boolean) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    const results = await Promise.allSettled(FEEDS.map((feed) => fetchFeed(feed)));
    const collected: NewsArticle[] = [];
    const failed: string[] = [];
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        collected.push(...result.value);
      } else {
        failed.push(FEEDS[index].source);
      }
    });
    collected.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
    setArticles(collected);
    setFailedSources(failed);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadFeeds(false), 0);
    return () => window.clearTimeout(timer);
  }, [loadFeeds]);

  const visibleArticles = useMemo(
    () => (filter === "all" ? articles : articles.filter((article) => article.category === filter)),
    [articles, filter],
  );

  return (
    <>
      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Veille technologique</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            Actualités IA, Big Data, Cybersécurité, Tech &amp; Finance.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Flux d&apos;actualités agrégés en temps réel depuis des sources spécialisées (aucune donnée stockée).
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par catégorie">
              {FILTERS.map((item) => (
                <button
                  aria-selected={filter === item.key}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    filter === item.key
                      ? "bg-blue-900 text-white dark:bg-blue-600"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-300"
                  }`}
                  key={item.key}
                  onClick={() => setFilter(item.key)}
                  role="tab"
                  type="button"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-900 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
              disabled={loading || refreshing}
              onClick={() => void loadFeeds(true)}
              type="button"
            >
              <RefreshCw className={refreshing ? "animate-spin" : ""} size={16} />
              {refreshing ? "Actualisation…" : "Actualiser"}
            </button>
          </div>

          {failedSources.length > 0 && !loading && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
              <WifiOff className="mt-0.5 shrink-0" size={16} />
              <p>
                Certaines sources sont temporairement indisponibles : {failedSources.join(", ")}. Les autres flux restent affichés.
              </p>
            </div>
          )}

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : visibleArticles.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center dark:border-slate-700">
              <Rss className="text-slate-400" size={32} />
              <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">Aucune actualité disponible</h2>
              <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {failedSources.length > 0
                  ? "Les flux RSS sont momentanément inaccessibles. Réessayez dans quelques instants."
                  : "Aucun article ne correspond à cette catégorie pour le moment."}
              </p>
              <button
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                onClick={() => void loadFeeds(true)}
                type="button"
              >
                <RefreshCw size={16} /> Réessayer
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleArticles.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-14 dark:border-slate-800 dark:bg-slate-950 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">Pour aller plus loin</p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Ressources &amp; Veille DataOps / MLOps
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Sélection de références pour suivre l&apos;actualité de la data et de l&apos;IA au quotidien.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {RESOURCE_GROUPS.map((group) => (
              <div
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                key={group.title}
              >
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-slate-100">
                  <group.icon className="text-blue-900 dark:text-blue-400" size={16} />
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.links.map((link) => (
                    <li key={link.url}>
                      <a
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/50 dark:hover:text-blue-200"
                        href={link.url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {link.label} <ArrowUpRight size={13} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default NewsPage;
