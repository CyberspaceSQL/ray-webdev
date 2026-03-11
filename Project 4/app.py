import os
from flask import Flask, request, jsonify, session, redirect
from flask_sqlalchemy import SQLAlchemy

basedir = os.path.abspath(os.path.dirname(__file__))

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'data.sqlite')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class Role(db.Model):
    __tablename__ = 'roles'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(64), index=True, unique=True)
    
    users = db.relationship('User', backref='role', lazy='dynamic')
    
    def __repr__(self):
        return '<Role %r>' % self.name
    
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(64), index=True, unique=True)
    email = db.Column(db.String(64), index=True, unique=True)
    
    role_id = db.Column(db.Integer, db.ForeignKey('roles.id'))
    
    def __repr__(self):
        return '<User %r>' % self.username
    

@app.route('/register', methods=['POST', 'GET'])
def register(): 
    data = request.get_json()
    existing_user = User.query.filter_by(username=data['username'], email=data['email']).first()
    if existing_user:
        return jsonify({'Message': 'Student already exists, try registering another student'}), 409
    all_user = User( username=data['username'], email=data['email'])
    db.session.add(all_user)
    db.session.commit()
    
    return jsonify({'Message': 'Student registered successfully'}), 201


@app.route('/students', methods=['GET'])
def get_student():
    students = User.query.all()
    results = []
    for student in students:
        results.append({
            'username': student.username,
            'email': student.email
        })
    return jsonify(results)

@app.route('/delete', methods=['DELETE'])
def delete():
    data = request.get_json()
    user = User.query.filter_by(username=data['username']).first()
    if user is None:
        return jsonify({'Message': 'Student not found'}), 404
    db.session.delete(user)
    db.session.commit()
    return jsonify({'Message' : 'Student deleted successfully'}), 200
    

@app.route('/update', methods=['PATCH'])
def update():
    data = request.get_json()
    user = User.query.filter_by(username=data['username']).first()
    if user is None:
        return jsonify({'Message': 'Enter a Username'}), 409
    user.username = data['new_username']
    user.email = data['new_email']
    db.session.commit()
    return jsonify({'Message': 'Student updated successfully'}), 200
    

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
