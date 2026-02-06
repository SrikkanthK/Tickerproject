
RealTicker — Stock Dashboard with AI Insights

RealTicker is a full-stack web application that displays Top 10 stocks, allows users to explore stock price history, and generates AI-powered insights using a HuggingFace LLM with a reliable fallback strategy.

Disclaimer: This project is for educational and demonstration purposes only. It is not financial advice.

--------------------------------------------------
FEATURES
--------------------------------------------------
- Top 10 stocks dashboard
- Clickable stock detail page
- Recent price history (mock data)
- AI-generated stock analysis
- Graceful AI fallback when external LLM is unavailable
- Clean, modern UI (React)
- REST API backend (FastAPI)

--------------------------------------------------
TECH STACK
--------------------------------------------------

Frontend:
- React (Vite)
- React Router
- Axios
- Plain CSS

Backend:
- Python 3
- FastAPI
- Uvicorn
- Requests

AI / LLM:
- HuggingFace Inference API
- Example model: facebook/bart-large-cnn
- LLM is used only for analysis, not for fetching stock prices

--------------------------------------------------
PROJECT STRUCTURE
--------------------------------------------------

Tickerproject/
  backend/
    main.py
    requirements.txt
    services/
      stock_service.py
      ai_service.py
    data/
      mock_stocks.json

  frontend/
    src/
      pages/
        Home.jsx
        StockDetail.jsx
      App.jsx
      main.jsx
      api.js
      index.css
    package.json

--------------------------------------------------
ARCHITECTURE OVERVIEW
--------------------------------------------------

React Frontend (localhost:5173)
        |
        | HTTP (REST)
        v
FastAPI Backend (localhost:8000)
        |
        | Reads mock stock data
        v
mock_stocks.json
        |
        | Sends price history as text prompt
        v
HuggingFace Inference API (LLM)

--------------------------------------------------
HOW AI IS USED
--------------------------------------------------

- Stock prices are NOT fetched by the LLM
- Stock data comes from a mock backend dataset
- Backend converts price history into a text prompt
- Prompt is sent to HuggingFace Inference API
- Natural-language analysis is returned

Reliability Strategy:
- Backend first attempts HuggingFace inference
- If model is unavailable or loading, a local fallback analysis is generated
- This ensures the AI feature always returns meaningful output

--------------------------------------------------
STOCK HISTORY EXPLANATION
--------------------------------------------------

- History represents recent sequential price points
- Implemented as last 10 mock price intervals
- Ordered from oldest to newest
- Easily extendable to real 6-month or 1-year market data

--------------------------------------------------
SETUP INSTRUCTIONS
--------------------------------------------------

Prerequisites:
- Python 3.10+
- Node.js 18+
- npm

Backend Setup:
1. cd backend
2. python -m venv .venv
3. Activate virtual environment
4. pip install -r requirements.txt
5. uvicorn main:app --reload

Backend runs at:
http://127.0.0.1:8000

Frontend Setup:
1. cd frontend
2. npm install
3. npm run dev

Frontend runs at:
http://localhost:5173

--------------------------------------------------
API ENDPOINTS
--------------------------------------------------

Stocks:
- GET /api/stocks/top10
- GET /api/stocks/{ticker}/history

AI:
- GET /api/ai/analyze/{ticker}

--------------------------------------------------
SUGGESTED DEMO FLOW
--------------------------------------------------

1. Open dashboard
2. View Top 10 stocks
3. Click a stock
4. View price history
5. Click Analyze with AI
6. Display AI insight

--------------------------------------------------
FINAL NOTES
--------------------------------------------------

- Clean separation of frontend and backend
- AI layer is pluggable and fault-tolerant
- Suitable for hackathons, assessments, and demos
- Easily extendable to real market data APIs

License: MIT
