from flask import Flask
from flask_cors import CORS
from routes.overlay_routes import overlay_bp  # Import the blueprint

app = Flask(__name__)
CORS(app)

# Register the overlay blueprint
app.register_blueprint(overlay_bp)

# Optional: Test DB connection route (for demo/testing)
@app.route("/test-db")
def test_db():
    # This is just to check if the backend is running and MongoDB is connected
    return {"message": "Backend is running!"}

if __name__ == "__main__":
    app.run(port=5000, debug=True)
