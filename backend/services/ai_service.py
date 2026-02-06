import os
import requests

HF_MODEL = os.getenv("HF_MODEL", "facebook/bart-large-cnn")
HF_API_URL = f"https://api-inference.huggingface.co/models/{HF_MODEL}"
HF_TOKEN = os.getenv("HF_TOKEN", "").strip()

HEADERS = {"Authorization": f"Bearer {HF_TOKEN}"} if HF_TOKEN else {}

def _fallback(ticker: str, history: list) -> str:
    if not history or len(history) < 2:
        return f"Not enough data to analyze {ticker}."

    start, end = history[0], history[-1]
    change = end - start
    pct = (change / start) * 100 if start else 0

    trend = "upward" if change > 0 else "downward" if change < 0 else "sideways"
    volatility = max(history) - min(history)

    return (
        f"{ticker} shows an overall {trend} move over the observed window. "
        f"Price moved from {start} to {end} ({pct:+.2f}%). "
        f"Range/volatility over this window is about {volatility}. "
        f"This is an educational summary, not financial advice."
    )

def analyze_stock(ticker: str, history: list):
    prompt = (
        f"Stock {ticker} recent prices: {', '.join(map(str, history))}. "
        f"Give a short analysis of trend, momentum, and risk in 3-5 sentences."
    )

    payload = {
        "inputs": prompt,
        "parameters": {"max_length": 130, "min_length": 40},
        "options": {"wait_for_model": True}  # ask HF to wait if possible
    }

    try:
        r = requests.post(HF_API_URL, headers=HEADERS, json=payload, timeout=25)
        data = r.json()

        # HF "loading" / error responses are dicts with "error"
        if isinstance(data, dict) and data.get("error"):
            return {"analysis": _fallback(ticker, history), "note": "HF model loading; used fallback."}

        # Summarization models typically return a list of dicts
        if isinstance(data, list) and len(data) > 0:
            text = data[0].get("summary_text") or data[0].get("generated_text")
            if text:
                return {"analysis": text}

        return {"analysis": _fallback(ticker, history), "note": "Unexpected HF response; used fallback."}

    except Exception:
        return {"analysis": _fallback(ticker, history), "note": "HF request failed; used fallback."}
