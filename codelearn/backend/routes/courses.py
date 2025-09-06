from flask import request, jsonify, Blueprint
from models.course import Course
from app import db

courses_bp = Blueprint('courses', __name__)

@courses_bp.route('/courses', methods=['GET'])
def get_courses():
    courses = Course.query.all()
    return jsonify([course.to_dict() for course in courses])

@courses_bp.route('/courses/<int:course_id>', methods=['GET'])
def get_course(course_id):
    course = Course.query.get_or_404(course_id)
    return jsonify(course.to_dict())

@courses_bp.route('/courses', methods=['POST'])
def create_course():
    data = request.json
    course = Course(
        title=data.get('title'),
        description=data.get('description'),
        language=data.get('language'),
        content=data.get('content')
    )
    db.session.add(course)
    db.session.commit()
    return jsonify(course.to_dict()), 201

@courses_bp.route('/courses/<int:course_id>', methods=['PUT'])
def update_course(course_id):
    course = Course.query.get_or_404(course_id)
    data = request.json
    
    course.title = data.get('title', course.title)
    course.description = data.get('description', course.description)
    course.language = data.get('language', course.language)
    course.content = data.get('content', course.content)
    
    db.session.commit()
    return jsonify(course.to_dict())

@courses_bp.route('/courses/<int:course_id>', methods=['DELETE'])
def delete_course(course_id):
    course = Course.query.get_or_404(course_id)
    db.session.delete(course)
    db.session.commit()
    return jsonify({'message': 'Course deleted successfully'})
