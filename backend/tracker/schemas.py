from datetime import datetime
from uuid import UUID
from typing import Optional, List
from ninja import Schema, ModelSchema
from .models import Application

class ApplicationSchema(ModelSchema):
    class Meta:
        model = Application
        fields = [
            'id', 'tracking_number', 'applicant_name', 'applicant_email',
            'company_name', 'application_type', 'description', 'status',
            'reviewer_comment', 'created_at', 'updated_at', 
            'submitted_at', 'reviewed_at'
        ]

class ApplicationCreateSchema(Schema):
    applicant_name: str
    applicant_email: str
    company_name: str
    application_type: str
    description: str

class ApplicationUpdateSchema(Schema):
    applicant_name: Optional[str] = None
    applicant_email: Optional[str] = None
    company_name: Optional[str] = None
    application_type: Optional[str] = None
    description: Optional[str] = None

class ReviewDecisionSchema(Schema):
    status: str  # Expected: APP, REJ, or NFI
    reviewer_comment: Optional[str] = None