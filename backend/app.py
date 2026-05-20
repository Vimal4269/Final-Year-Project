from flask import Flask
from flask_cors import CORS
import os
from routes.doi import doi_bp
from routes.history import history_bp
from routes.cases import cases_bp
from database.models import db

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Configure Database
    base_dir = os.path.abspath(os.path.dirname(__file__))
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(base_dir, 'instance', 'doi_ai.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    db.init_app(app)
    
    # Register Blueprints
    app.register_blueprint(doi_bp, url_prefix='/api/doi')
    app.register_blueprint(history_bp, url_prefix='/api/history')
    app.register_blueprint(cases_bp, url_prefix='/api/cases')
    
    with app.app_context():
        db.create_all()
        
    return app

app = create_app()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
