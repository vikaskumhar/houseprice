from database.connection import get_connection

conn = get_connection()

print("Database connected")

conn.close()