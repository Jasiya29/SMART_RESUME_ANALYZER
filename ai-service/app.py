import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from routes import ai_blueprint

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)

# Enable CORS so your React/Spring Boot apps don't get blocked
CORS(app)

# Register the routes we defined
app.register_blueprint(ai_blueprint, url_prefix='/api/v1')

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5001))
    print(f"--- AI Service Started on port {port} ---")
    app.run(host='0.0.0.0', port=port, debug=True)