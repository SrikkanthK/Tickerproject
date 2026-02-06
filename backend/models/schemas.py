from pydantic import BaseModel
from typing import List

class Stock(BaseModel):
    ticker: str
    company: str
    price: float
    change_percent: float
    volume: int

class StockHistory(BaseModel):
    ticker: str
    history: List[float]

class AIAnalysis(BaseModel):
    trend: str
    risk_level: str
    suggested_action: str
    disclaimer: str
