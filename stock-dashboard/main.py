from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf
import pandas as pd
import numpy as np

app = FastAPI(title="Stock Data Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/companies")
def get_companies():
    return ["AAPL", "TSLA", "MSFT"]


@app.get("/data/{symbol}")
def get_data(symbol: str):
    ticker = yf.Ticker(symbol)
    df = ticker.history(period="30d")

    if df.empty:
        return {"error": f"No data found for symbol: {symbol}"}

    df = df.reset_index()
    df.rename(columns={df.columns[0]: 'Date'}, inplace=True)

    df["daily_return"] = (df["Close"] - df["Open"]) / df["Open"]
    df["7_day_ma"] = df["Close"].rolling(window=7).mean()

    df["Date"] = pd.to_datetime(df["Date"]).dt.strftime('%Y-%m-%d')

    result_df = df[["Date", "Open", "Close", "daily_return", "7_day_ma"]]
    result_df = result_df.replace({np.nan: None})

    return result_df.to_dict(orient="records")


@app.get("/summary/{symbol}")
def get_summary(symbol: str):
    ticker = yf.Ticker(symbol)
    df = ticker.history(period="1y")

    if df.empty:
        return {"error": f"No data found for symbol: {symbol}"}

    high = df["High"].max()
    low = df["Low"].min()
    avg = df["Close"].mean()

    high = float(high) if pd.notna(high) else 0
    low = float(low) if pd.notna(low) else 0
    avg = float(avg) if pd.notna(avg) else 0

    return {
        "symbol": symbol.upper(),
        "52_week_high": high,
        "52_week_low": low,
        "average_closing_price": avg
    }