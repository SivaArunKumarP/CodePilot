from app.database import get_db_connection


def get_profile(user_id):

    conn = get_db_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT
            id,
            username,
            email,
            created_at
        FROM users
        WHERE id=%s
        """,
        (user_id,)
    )

    user = cursor.fetchone()

    cursor.execute(
        """
        SELECT COUNT(*) total
        FROM coding_records
        WHERE user_id=%s
        """,
        (user_id,)
    )

    total = cursor.fetchone()["total"]

    cursor.execute(
        """
        SELECT COUNT(*) solved
        FROM coding_records
        WHERE user_id=%s
        AND status='Solved'
        """,
        (user_id,)
    )

    solved = cursor.fetchone()["solved"]

    cursor.execute(
        """
        SELECT COUNT(*) favorite
        FROM coding_records
        WHERE user_id=%s
        AND favorite=1
        """,
        (user_id,)
    )

    favorite = cursor.fetchone()["favorite"]

    cursor.close()
    conn.close()

    return {
        "username": user["username"],
        "email": user["email"],
        "joined": user["created_at"],
        "total": total,
        "solved": solved,
        "favorite": favorite
    }