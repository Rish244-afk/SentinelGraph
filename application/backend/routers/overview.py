"""
SentinelGraph API - Overview / Command Center Router.
"""

from fastapi import APIRouter
from application.backend.services.data_service import DataService

router = APIRouter(prefix="/api/overview", tags=["Overview"])


@router.get("")
def get_overview_data():
    ds = DataService.get_instance()
    return ds.get_overview_kpis()
