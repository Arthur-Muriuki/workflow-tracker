from typing import List
from django.shortcuts import get_object_or_404
from django.utils import timezone
from ninja import NinjaAPI
from .models import Application
from .schemas import (
    ApplicationSchema, ApplicationCreateSchema, 
    ApplicationUpdateSchema, ReviewDecisionSchema
)

api = NinjaAPI(title="Application Workflow API")

@api.get("/applications", response=List[ApplicationSchema])
def list_applications(request):
    return Application.objects.all()

@api.post("/applications", response=ApplicationSchema)
def create_application(request, data: ApplicationCreateSchema):
    # Initial status is DRAFT by default via model
    app = Application.objects.create(**data.dict())
    return app

@api.get("/applications/{app_id}", response=ApplicationSchema)
def get_application(request, app_id: int):
    return get_object_or_404(Application, id=app_id)

@api.patch("/applications/{app_id}", response=ApplicationSchema)
def update_application(request, app_id: int, data: ApplicationUpdateSchema):
    app = get_object_or_404(Application, id=app_id)
    
    # Rule: Only Draft or Need More Information can be edited
    if app.status not in [Application.Status.DRAFT, Application.Status.NEED_INFO]:
        return api.create_response(
            request, 
            {"message": "Only Draft or applications needing information can be edited."}, 
            status=400
        )
    
    for attr, value in data.dict(exclude_unset=True).items():
        setattr(app, attr, value)
    app.save()
    return app

@api.post("/applications/{app_id}/submit", response=ApplicationSchema)
def submit_application(request, app_id: int):
    app = get_object_or_404(Application, id=app_id)
    
    # Rule: Only Draft or Need More Information can be submitted
    if app.status not in [Application.Status.DRAFT, Application.Status.NEED_INFO]:
        return api.create_response(request, {"message": "Invalid status for submission."}, status=400)
    
    app.status = Application.Status.SUBMITTED
    app.submitted_at = timezone.now()
    app.save()
    return app

@api.post("/applications/{app_id}/start-review", response=ApplicationSchema)
def start_review(request, app_id: int):
    app = get_object_or_404(Application, id=app_id)
    
    if app.status != Application.Status.SUBMITTED:
        return api.create_response(request, {"message": "Only submitted applications can be reviewed."}, status=400)
    
    app.status = Application.Status.UNDER_REVIEW
    app.save()
    return app

@api.post("/applications/{app_id}/decision", response=ApplicationSchema)
def record_decision(request, app_id: int, data: ReviewDecisionSchema):
    app = get_object_or_404(Application, id=app_id)
    
    if app.status != Application.Status.UNDER_REVIEW:
        return api.create_response(request, {"message": "Application must be 'Under Review' for a decision."}, status=400)
    
    # Rule: Comment required for Rejection or Need More Info
    if data.status in [Application.Status.REJECTED, Application.Status.NEED_INFO] and not data.reviewer_comment:
        return api.create_response(request, {"message": "Comment is required for this decision."}, status=400)
    
    app.status = data.status
    app.reviewer_comment = data.reviewer_comment
    app.reviewed_at = timezone.now()
    app.save()
    return app