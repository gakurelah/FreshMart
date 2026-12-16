import unittest
from unittest.mock import patch, MagicMock

from app import app


class FreshMartAPITestCase(unittest.TestCase):

    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def test_home_endpoint(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["status"], "running")
        self.assertIn("Welcome to FreshMart", response.json["message"])

    def test_health_endpoint(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json["status"], "healthy")
        self.assertEqual(response.json["application"], "FreshMart")

    @patch("app.get_db_connection")
    def test_products_endpoint(self, mock_connection):
        mock_conn = MagicMock()
        mock_cursor = MagicMock()

        mock_connection.return_value = mock_conn
        mock_conn.cursor.return_value = mock_cursor

        mock_cursor.fetchall.return_value = [
            {"id": 1, "name": "Rice 5kg", "price": 5000}
        ]

        response = self.client.get("/api/products")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json[0]["name"], "Rice 5kg")
        mock_cursor.execute.assert_called_once_with(
            "SELECT * FROM products ORDER BY id"
        )
        mock_cursor.close.assert_called_once()
        mock_conn.close.assert_called_once()

    @patch("app.get_db_connection")
    def test_products_database_error(self, mock_connection):
        mock_connection.side_effect = Exception("Database unavailable")

        response = self.client.get("/api/products")

        self.assertEqual(response.status_code, 500)
        self.assertIn("error", response.json)


if __name__ == "__main__":
    unittest.main()



