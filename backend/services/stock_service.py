import json
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "mock_stocks.json"

def load_stocks():
    with open(DATA_PATH, "r") as f:
        return json.load(f)

def get_top_10_stocks():
    stocks = load_stocks()
    # Sort by volume (example criteria)
    return sorted(stocks, key=lambda x: x["volume"], reverse=True)[:10]

def get_stock_history(ticker: str):
    stocks = load_stocks()
    for stock in stocks:
        if stock["ticker"] == ticker:
            return stock["history"]
    return None
