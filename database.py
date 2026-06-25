import sqlite3

def init_db():

    conn = sqlite3.connect("ai_guard.db")

    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS emergency_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            risk_score INTEGER,
            status TEXT
        )
    """)

    conn.commit()
    conn.close()


def save_log(risk_score, status):

    conn = sqlite3.connect("ai_guard.db")

    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO emergency_logs
        (risk_score, status)
        VALUES (?, ?)
        """,
        (risk_score, status)
    )

    conn.commit()
    conn.close()