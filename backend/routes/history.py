from flask import Blueprint, jsonify
from database.models import Case

history_bp = Blueprint('history', __name__)

@history_bp.route('/cases', methods=['GET'])
def get_cases():
    try:
        # Get all cases, ordered by newest first
        cases = Case.query.order_by(Case.created_at.desc()).all()
        
        results = []
        for c in cases:
            results.append({
                "id": c.id,
                "case_id": c.case_id,
                "patient_name": c.patient_name,
                "doi_mm": c.doi_mm,
                "deepest_point": [c.deepest_x, c.deepest_y] if c.deepest_x is not None else None,
                "surface_y": c.surface_y,
                "uploaded_image": c.uploaded_image,
                "processed_image": c.processed_image,
                "created_at": c.created_at.isoformat()
            })
            
        return jsonify({"success": True, "cases": results}), 200
        
    except Exception as e:
        print(f"Error fetching cases: {e}")
        return jsonify({"success": False, "message": str(e)}), 500
