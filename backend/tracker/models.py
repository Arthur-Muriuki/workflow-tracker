from django.db import models

import uuid
from django.db import models
from django.utils.translation import gettext_lazy as _

class Application(models.Model):
    """
    Core model representing a workflow application.
    Tracks state transitions and applicant metadata.
    """
    class ApplicationType(models.TextChoices):
        RECORDATION = 'REC', _('Recordation')
        RENEWAL = 'REN', _('Renewal')
        CHANGE_OWNERSHIP = 'COO', _('Change of Ownership')
        CHANGE_NAME = 'CON', _('Change of Name')
        DISCONTINUATION = 'DIS', _('Discontinuation')

    class Status(models.TextChoices):
        DRAFT = 'DRF', _('Draft')
        SUBMITTED = 'SUB', _('Submitted')
        UNDER_REVIEW = 'REV', _('Under Review')
        NEED_INFO = 'NFI', _('Need More Information')
        APPROVED = 'APP', _('Approved')
        REJECTED = 'REJ', _('Rejected')

    tracking_number = models.UUIDField(default=uuid.uuid4, editable=False, unique=True, db_index=True)
    applicant_name = models.CharField(max_length=255)
    applicant_email = models.EmailField()
    company_name = models.CharField(max_length=255)
    application_type = models.CharField(max_length=3, choices=ApplicationType.choices)
    description = models.TextField()
    
    status = models.CharField(max_length=3, choices=Status.choices, default=Status.DRAFT, db_index=True)
    reviewer_comment = models.TextField(blank=True, null=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    submitted_at = models.DateTimeField(blank=True, null=True)
    reviewed_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.tracking_number} - {self.status}"