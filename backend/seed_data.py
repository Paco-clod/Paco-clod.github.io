import os
from pathlib import Path

from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv(Path(__file__).with_name(".env"))

# Nouveaux projets privés à ajouter sans écraser les projets existants.
nouveaux_projets = [
    {
        "id_projet": "mybakup-ai",
        "titre": "MyBakup — AI Intake & Smart Matching",
        "role": "Ingénieur IA & MLOps",
        "organisation": "Mybakup",
        "description": "Prototype d'intelligence artificielle en deux étapes pour qualifier les besoins médicaux des voyageurs et optimiser la mise en relation avec les praticiens.",
        "categorie": "Data & IA",
        "statut": "Dépôt Privé (Architecture & Démo disponibles)"
    },
    {
        "id_projet": "kora-platform",
        "titre": "Kora Platform — Streaming & Découverte",
        "role": "Architecte Full-Stack",
        "organisation": "Projet Produit",
        "description": "Plateforme mondiale de découverte et de streaming 100 % dédiée aux contenus produits en Afrique.",
        "categorie": "Dev Web & Mobile",
        "statut": "Dépôt Privé"
    }
]

# 2. Expériences professionnelles
experiences = [
    {
        "poste": "Ingénieur IA & MLOps",
        "entreprise": "Mybakup (Partenariat ESIEE-IT)",
        "type_contrat": "CDD / Mission Entreprise",
        "periode": "Octobre 2026 - Aujourd'hui",
        "lieu": "Cergy-Pontoise, France (Hybride)",
        "description": "Conception et développement d'un moteur d'analyse de besoins en langage naturel (AI Intake) et de Smart Matching entre voyageurs et professionnels de santé.",
        "stack": ["Python", "FastAPI", "NLP", "MLOps", "Smart Matching"]
    },
    {
        "poste": "Ingénieur IA & MLOps",
        "entreprise": "Mybakup (Partenariat ESIEE-IT)",
        "type_contrat": "CDD / Mission Entreprise",
        "periode": "Octobre 2026 - Aujourd'hui",
        "lieu": "Cergy-Pontoise, France (Hybride)",
        "description": "Conception et développement d'un moteur d'analyse de besoins en langage naturel (AI Intake) et de Smart Matching entre voyageurs et professionnels de santé.",
        "stack": ["Python", "FastAPI", "NLP", "MLOps", "Smart Matching"]
    },
    {
        "poste": "Responsable Système d'Information",
        "entreprise": "GDB & ASSOCIÉS",
        "type_contrat": "CDD",
        "periode": "Septembre 2025 - Août 2026",
        "lieu": "Cotonou, Bénin",
        "description": "Alignement de la stratégie SI avec la vision globale du cabinet, modernisation de l'infrastructure logicielle et matérielle pour 100 % des collaborateurs.",
        "stack": ["Gouvernance SI", "Gestion de projet IT", "Infrastructure"]
    },
    {
        "poste": "Consultant Digitalisation & Data Analyst",
        "entreprise": "GIZ / LNB / K-POLYGONE",
        "type_contrat": "Missions de Conseil",
        "periode": "2023 - 2025",
        "lieu": "Bénin",
        "description": "Dématérialisation des e-services publics (GIZ), refonte des processus RH (LNB) et modélisation décisionnelle Power BI (K-POLYGONE).",
        "stack": ["Power BI", "Digitalisation", "Analyse Fonctionnelle", "SQL"]
    }
]

def run_seeding():
    mongo_uri = os.getenv("MONGO_URI")
    if not mongo_uri:
        raise RuntimeError("La variable MONGO_URI doit être définie dans backend/.env ou l'environnement.")

    client = MongoClient(mongo_uri, serverSelectionTimeoutMS=10000)
    try:
        client.admin.command("ping")
        db = client["portfolio_db"]

        for projet in nouveaux_projets:
            db.projets_clients.update_one(
                {"id_projet": projet["id_projet"]},
                {"$set": projet},
                upsert=True,
            )

        for experience in experiences:
            db.experiences.update_one(
                {
                    "poste": experience["poste"],
                    "entreprise": experience["entreprise"],
                },
                {"$set": experience},
                upsert=True,
            )

        project_ids = [projet["id_projet"] for projet in nouveaux_projets]
        inserted_projects = db.projets_clients.count_documents({"id_projet": {"$in": project_ids}})
        inserted_experiences = db.experiences.count_documents(
            {
                "poste": experiences[0]["poste"],
                "entreprise": experiences[0]["entreprise"],
            }
        )
        if inserted_projects != len(nouveaux_projets) or inserted_experiences != len(experiences):
            raise RuntimeError("La vérification des documents ajoutés dans MongoDB a échoué.")

        print(
            "Seeding vérifié dans MongoDB Atlas : "
            f"{len(nouveaux_projets)} nouveaux projets et "
            f"{len(experiences)} expérience(s) synchronisés."
        )
    finally:
        client.close()

if __name__ == "__main__":
    run_seeding()

db.experiences.delete_many({})

db.experiences.insert_many(experiences)