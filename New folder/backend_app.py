from flask import Flask
from flask_cors import CORS
from config import Config # type: ignore
from database import init_db # type: ignore
from routes.auth import auth_bp # type: ignore
from routes.assessment import assessment_bp # type: ignore
from routes.chatbot import chatbot_bp # type: ignore

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Enable CORS for React frontend
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:3000"}})
    
    # Initialize database
    init_db(app)
    
    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(assessment_bp, url_prefix='/api/assessment')
    app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')
    
    @app.route('/api/health')
    def health_check():
        return {'status': 'healthy'}, 200
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
