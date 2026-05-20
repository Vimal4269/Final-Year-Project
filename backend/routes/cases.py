import os
import uuid
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from database.models import Case, Slide, db

cases_bp = Blueprint('cases', __name__)

UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@cases_bp.route('/create', methods=['POST'])
def create_case():
    data = request.form
    patient_name = data.get('patient_name', 'Unknown')
    case_id = f"CASE-{uuid.uuid4().hex[:6].upper()}"
    
    new_case = Case(patient_name=patient_name, case_id=case_id)
    db.session.add(new_case)
    db.session.commit()
    
    # Handle files
    files = request.files.getlist('slides')
    for file in files:
        if file and file.filename:
            filename = secure_filename(f"{uuid.uuid4().hex}_{file.filename}")
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            # Save slide to db
            new_slide = Slide(case_id=new_case.id, image_path=filepath)
            db.session.add(new_slide)
            
    db.session.commit()
    
    return jsonify({
        "success": True,
        "case_id": new_case.id,
        "case_number": new_case.case_id,
        "message": f"Case created with {len(files)} slides."
    }), 201

@cases_bp.route('/list', methods=['GET'])
def list_cases():
    cases = Case.query.order_by(Case.created_at.desc()).all()
    results = []
    for c in cases:
        results.append({
            "id": c.id,
            "patient_name": c.patient_name,
            "case_id": c.case_id,
            "max_doi_mm": c.max_doi_mm,
            "t_stage": c.t_stage,
            "risk_classification": c.risk_classification,
            "slide_count": len(c.slides),
            "created_at": c.created_at.isoformat()
        })
    return jsonify({"success": True, "cases": results})

@cases_bp.route('/<int:case_id>', methods=['GET'])
def get_case(case_id):
    c = Case.query.get_or_404(case_id)
    slides = [{
        "id": s.id,
        "image_path": s.image_path,
        "doi_mm": s.doi_mm
    } for s in c.slides]
    
    return jsonify({
        "success": True,
        "case": {
            "id": c.id,
            "patient_name": c.patient_name,
            "case_id": c.case_id,
            "max_doi_mm": c.max_doi_mm,
            "t_stage": c.t_stage,
            "risk_classification": c.risk_classification,
            "slides": slides
        }
    })
