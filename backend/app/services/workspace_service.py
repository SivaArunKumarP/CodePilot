from app.database import get_db_connection


def add_record(data):

    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO coding_records
    (user_id,title,topic,difficulty,platform,status,notes,favorite)
    VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
    """

    cursor.execute(
        query,
        (
            data["user_id"],
            data["title"],
            data["topic"],
            data["difficulty"],
            data["platform"],
            data["status"],
            data["notes"],
            data["favorite"]
        )
    )

    conn.commit()

    cursor.close()
    conn.close()


def get_records(user_id):

    conn = get_db_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM coding_records
        WHERE user_id=%s
        ORDER BY created_at DESC
        """,
        (user_id,)
    )

    records = cursor.fetchall()

    cursor.close()
    conn.close()

    return records


def update_record(record_id, user_id, data):

    conn = get_db_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE coding_records

        SET

        title=%s,
        topic=%s,
        difficulty=%s,
        platform=%s,
        status=%s,
        notes=%s,
        favorite=%s

        WHERE id=%s
        AND user_id=%s
        """,
        (
            data["title"],
            data["topic"],
            data["difficulty"],
            data["platform"],
            data["status"],
            data["notes"],
            data["favorite"],
            record_id,
            user_id
        )
    )

    conn.commit()

    cursor.close()
    conn.close()


def delete_record(record_id, user_id):

    conn = get_db_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        DELETE FROM coding_records
        WHERE id=%s
        AND user_id=%s
        """,
        (
            record_id,
            user_id
        )
    )

    conn.commit()

    cursor.close()
    conn.close()


def toggle_favorite(record_id, user_id):

    conn = get_db_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE coding_records

        SET favorite = NOT favorite

        WHERE id=%s

        AND user_id=%s
        """,
        (
            record_id,
            user_id
        )
    )

    conn.commit()

    cursor.close()
    conn.close()