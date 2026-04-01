# 📈 Stock Data Dashboard

A beginner-friendly, full-stack web application for monitoring stock data in real-time. This project features a Python-based FastAPI backend to fetch market data using `yfinance` and a beautiful, custom-built frontend using vanilla HTML, CSS, and JavaScript.

## 🌟 Project Overview

This dashboard provides a clean and modern user interface to analyze top stocks (AAPL, TSLA, MSFT). It fetches the latest 30-day historical data, charts the closing prices dynamically using Chart.js, and calculates a convenient 52-week summary for quick at-a-glance insights.

## ✨ Features

- **Real-time Stock Data**: Fetches up-to-date market information seamlessly via `yfinance`.
- **52-Week Summary Card**: Displays the 52-week high, 52-week low, and average closing price clearly.
- **Dynamic Price Trends**: Visualizes the last 30 days of closing price data beautifully on an interactive line chart.
- **Stock Selection Dropdown**: Easily switch and load data for different companies.
- **Modern Interactive UI**: Designed from scratch using responsive "glassmorphism" styling, gradients, and hover transitions.

## 🛠️ Tech Stack

**Backend**
- **Python (FastAPI)**: High-performance API framework handling data processing.
- **yfinance**: Reliable library for downloading market data from Yahoo Finance.
- **Pandas & NumPy**: For efficient data processing and moving average calculations.

**Frontend**
- **HTML5 & CSS3**: Custom styles, flexbox layouts, and sleek CSS gradients (No external CSS frameworks required!).
- **Vanilla JavaScript**: DOM manipulation and handling asynchronous API requests.
- **Chart.js**: Open-source visualization library for rendering the dynamic stock chart over a canvas.

## 🚀 Setup Instructions

Follow these simple steps to run the dashboard on your local machine:

### 1. Prerequisites
Make sure you have [Python 3.8+](https://www.python.org/downloads/) installed.

### 2. Install Dependencies
Navigate into the project folder using your terminal, then install the required Python packages:

```bash
pip install -r requirements.txt
```

### 3. Run the Backend Server
Start up the FastAPI backend locally:

```bash
uvicorn main:app --reload
```
The API should now be running securely at `http://127.0.0.1:8000`.

### 4. Launch the Frontend
You don't need a Node.js server! Because CORS is configured on the backend, you can simply **double-click the `index.html` file** in your file explorer to launch the dashboard in your default web browser.

## 📡 API Endpoints 

The backend serves the following endpoints globally:

- `GET /companies`: Returns a static list of the provided stock ticker symbols.
- `GET /data/{symbol}`: Returns a JSON array containing the last 30 days' `Open`, `Close`, `daily_return`, and `7_day_ma` values.
- `GET /summary/{symbol}`: Returns the highest, lowest, and average closing price metrics from the past year.

## 📁 Project Structure

```text
stock-dashboard/
├── main.py            # FastAPI backend logic and routing endpoints
├── requirements.txt   # Python dependency list
├── index.html         # Main dashboard HTML structure
├── style.css          # UI styles, colors, and layout configurations
├── script.js          # Chart rendering and backend fetch requests logic
└── README.md          # Project documentation (You are here!)
```

## 👨‍💻 Author

**Sachin Jat**
