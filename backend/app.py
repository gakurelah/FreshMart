
from flask import Flask, jsonify
from flask_cors import CORS
import os
import psycopg2
from psycopg2.extras import RealDictCursor

app = Flask(__name__)
CORS(app)

def get_db_connection():
    return psycopg2.connect(
        host=os.getenv("DB_HOST", "localhost"),
        database=os.getenv("DB_NAME", "freshmart"),
        user=os.getenv("DB_USER", "freshmart"),
        password=os.getenv("DB_PASSWORD", "freshmart123"),
        port=os.getenv("DB_PORT", "5432")
    )

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to FreshMart Supermarket API",
        "status": "running"
    })

@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
        "application": "FreshMart"
    }), 200

@app.route("/api/products")
def products():
    try:
        connection = get_db_connection()
        cursor = connection.cursor(cursor_factory=RealDictCursor)

        cursor.execute("SELECT * FROM products ORDER BY id")
        data = cursor.fetchall()

        cursor.close()
        connection.close()

        return jsonify(data)

    except Exception as error:
        return jsonify({"error": str(error)}), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)



