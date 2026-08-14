from database import db
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

class User(db.Model):
    __tablename__ = 'user'
    
    user_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    email = db.Column(db.String(255), unique=True, nullable=False)
    hashed_password = db.Column(db.String(255), nullable=False)
    name = db.Column(db.String(100), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    assessments = db.relationship('Assessment', backref='user', lazy=True)
    major_selection = db.relationship('UserMajorSelection', backref='user', uselist=False)
    
    def set_password(self, password):
        self.hashed_password = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.hashed_password, password)
    
    def to_dict(self):
        return {
            'user_id': self.user_id,
            'email': self.email,
            'name': self.name,
            'created_at': self.created_at.isoformat()
        }

class Assessment(db.Model):
    __tablename__ = 'assessment'
    
    assessment_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.user_id'), nullable=False)
    test_date = db.Column(db.DateTime, default=datetime.utcnow)
    raw_responses_json = db.Column(db.Text, nullable=False)
    analysis_output_json = db.Column(db.Text, nullable=False)
    is_final_recommendation = db.Column(db.Boolean, default=False)
    
    def to_dict(self):
        return {
            'assessment_id': self.assessment_id,
            'user_id': self.user_id,
            'test_date': self.test_date.isoformat(),
            'raw_responses_json': self.raw_responses_json,
            'analysis_output_json': self.analysis_output_json,
            'is_final_recommendation': self.is_final_recommendation
        }

class UserMajorSelection(db.Model):
    __tablename__ = 'user_major_selection'
    
    selection_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.user_id'), unique=True, nullable=False)
    recommended_major = db.Column(db.String(50), nullable=False)
    source_assessment_id = db.Column(db.Integer, db.ForeignKey('assessment.assessment_id'), nullable=False)
    selection_date = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'selection_id': self.selection_id,
            'user_id': self.user_id,
            'recommended_major': self.recommended_major,
            'source_assessment_id': self.source_assessment_id,
            'selection_date': self.selection_date.isoformat()
        }