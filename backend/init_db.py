import os
import sqlite3
from datetime import datetime
import argparse

import pandas as pd


def init_db(db_path: str):
    with sqlite3.connect(db_path) as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS emoji_categories (
                category_name TEXT PRIMARY KEY,
                image_count INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS emoji_details (
                category_name TEXT NOT NULL,
                emoji_name TEXT NOT NULL,
                upload_time TEXT NOT NULL,
                favorite_count INTEGER NOT NULL,
                image_url TEXT NOT NULL,
                PRIMARY KEY (category_name, emoji_name),
                FOREIGN KEY (category_name) REFERENCES emoji_categories (category_name)
            )
            """
        )
        conn.commit()


def seed_from_excel(db_path: str, xlsx_path: str):
    if not os.path.exists(xlsx_path):
        raise FileNotFoundError(f"file not found: {xlsx_path}")

    df = pd.read_excel(xlsx_path)
    if "object" not in df.columns or "url" not in df.columns:
        raise ValueError("xlsx must contain 'object' and 'url' columns")

    now = datetime.utcnow().isoformat()
    rows = []
    category_counts = {}
    for _, row in df.iterrows():
        obj = str(row["object"])
        url = str(row["url"])
        parts = obj.split("/")
        if len(parts) < 3:
            continue
        category = parts[1]
        filename = parts[-1]
        emoji_name = os.path.splitext(filename)[0]
        rows.append((category, emoji_name, now, 0, url))
        category_counts[category] = category_counts.get(category, 0) + 1

    with sqlite3.connect(db_path) as conn:
        cursor = conn.cursor()
        for category, count in category_counts.items():
            cursor.execute(
                """
                INSERT OR REPLACE INTO emoji_categories
                (category_name, image_count, created_at)
                VALUES (?, ?, ?)
                """,
                (category, count, now),
            )

        cursor.executemany(
            """
            INSERT OR REPLACE INTO emoji_details
            (category_name, emoji_name, upload_time, favorite_count, image_url)
            VALUES (?, ?, ?, ?, ?)
            """,
            rows,
        )
        conn.commit()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--db", default=os.path.join("backend", "emoji.db"))
    parser.add_argument("--xlsx", required=True)
    args = parser.parse_args()

    init_db(args.db)
    seed_from_excel(args.db, args.xlsx)
    print(f"Database initialized: {args.db}")


if __name__ == "__main__":
    main()
