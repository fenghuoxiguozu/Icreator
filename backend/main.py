from datetime import datetime
import os
import sqlite3
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AICreateRequest(BaseModel):
    prompt: str


DB_PATH = os.getenv("EMOJI_DB_PATH", os.path.join("backend", "emoji.db"))
DEFAULT_XLSX_PATH = os.getenv("EMOJI_XLSX_PATH", "")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/ai/create")
def ai_create(payload: AICreateRequest):
    prompt = payload.prompt.strip()
    if not prompt:
        return {"success": False, "message": "prompt is required"}

    # Placeholder result for frontend integration.
    return {
        "success": True,
        "result": {
            "title": "表情包草稿",
            "caption": f"{prompt} · 轻松一下",
            "tags": ["可爱", "搞笑", "热梗"],
        },
    }


def _get_conn():
    return sqlite3.connect(DB_PATH)


def init_db():
    with _get_conn() as conn:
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


def seed_from_excel(xlsx_path: str):
    import pandas as pd
    if not xlsx_path:
        raise ValueError("xlsx_path is required")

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

    with _get_conn() as conn:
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


@app.post("/admin/init-db")
def admin_init_db(xlsx_path: Optional[str] = None):
    try:
        init_db()
        if xlsx_path or DEFAULT_XLSX_PATH:
            seed_from_excel(xlsx_path or DEFAULT_XLSX_PATH)
        return {"success": True, "db_path": DB_PATH}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/emoji/categories")
def list_categories():
    init_db()
    with _get_conn() as conn:
        cursor = conn.cursor()
        cursor.execute(
            "SELECT category_name, image_count, created_at FROM emoji_categories"
        )
        data = [
            {"category_name": r[0], "image_count": r[1], "created_at": r[2]}
            for r in cursor.fetchall()
        ]
    return {"success": True, "data": data}


@app.get("/emoji/details")
def list_details(category: str):
    init_db()
    with _get_conn() as conn:
        cursor = conn.cursor()
        cursor.execute(
            """
            SELECT category_name, emoji_name, upload_time, favorite_count, image_url
            FROM emoji_details
            WHERE category_name = ?
            """,
            (category,),
        )
        data = [
            {
                "category_name": r[0],
                "emoji_name": r[1],
                "upload_time": r[2],
                "favorite_count": r[3],
                "image_url": r[4],
            }
            for r in cursor.fetchall()
        ]
    return {"success": True, "data": data}
