from app import create_app
from app.database import get_db_connection

app = create_app()

try:
    conn = get_db_connection()
    print("✅ Database Connected Successfully!")
    conn.close()
except Exception as e:
    print("❌ Database Connection Failed!")
    print(e)

if __name__ == "__main__":
    app.run(debug=True)