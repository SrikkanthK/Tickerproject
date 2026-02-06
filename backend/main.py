from fastapi import FastAPI, HTTPException
from services.stock_service import get_top_10_stocks, get_stock_history
from services.ai_service import analyze_stock

app = FastAPI(title="RealTicker API")
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/stocks/top10")
def top_10_stocks():
    return get_top_10_stocks()

@app.get("/api/stocks/{ticker}/history")
def stock_history(ticker: str):
    history = get_stock_history(ticker.upper())
    if not history:
        raise HTTPException(status_code=404, detail="Stock not found")
    return {"ticker": ticker.upper(), "history": history}

@app.post("/api/stocks/{ticker}/analyze")
def analyze(ticker: str):
    history = get_stock_history(ticker.upper())
    if not history:
        raise HTTPException(status_code=404, detail="Stock not found")
    return analyze_stock(history)

@app.get("/api/ai/analyze/{ticker}")
def ai_analysis(ticker: str):
    history = get_stock_history(ticker)

    if not history:
        return {"analysis": "No stock data found."}

    return analyze_stock(ticker, history)




