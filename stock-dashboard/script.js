// Wait for the DOM to fully load before running the script
document.addEventListener("DOMContentLoaded", () => {
    // 1. Get references to our DOM elements
    const stockSelect = document.getElementById("stock-select");
    const loadBtn = document.getElementById("load-btn");
    
    // Summary values
    const statHigh = document.getElementById("stat-high");
    const statLow = document.getElementById("stat-low");
    const statAvg = document.getElementById("stat-avg");
    
    // Chart canvas context
    const ctx = document.getElementById("stockChart").getContext("2d");
    let stockChartInstance = null; // We'll use this to keep track of the chart instance so we can destroy it before redrawing

    // Backend URL
    const BASE_URL = "http://127.0.0.1:8000";

    // Format currency to make it look nice (e.g. $1,234.56)
    const formatCurrency = (value) => {
        if (value === undefined || value === null || value === "--") return "--";
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
    };

    // 2. Main function to fetch and display data
    const loadStockData = async () => {
        const symbol = stockSelect.value;
        if (!symbol) return;

        // Set UI to loading state
        loadBtn.classList.add("loading");
        loadBtn.disabled = true;

        try {
            // ---- STEP A: Fetch and display summary data ----
            const summaryResponse = await fetch(`${BASE_URL}/summary/${symbol}`);
            if (!summaryResponse.ok) throw new Error("Failed to fetch summary data");
            const summaryData = await summaryResponse.json();

            // Check if there was an error in the response
            if (summaryData.error) {
                alert(summaryData.error);
                return;
            }

            // Update DOM with formatted summary values
            statHigh.textContent = formatCurrency(summaryData["52_week_high"]);
            statLow.textContent = formatCurrency(summaryData["52_week_low"]);
            statAvg.textContent = formatCurrency(summaryData["average_closing_price"]);

            // ---- STEP B: Fetch and display chart data ----
            const historyResponse = await fetch(`${BASE_URL}/data/${symbol}`);
            if (!historyResponse.ok) throw new Error("Failed to fetch historical data");
            const historyData = await historyResponse.json();

            if (historyData.error) {
                alert(historyData.error);
                return;
            }

            // Extract labels (Dates) and values (Closing Prices) for Chart.js
            const dates = historyData.map(item => item.Date);
            const closePrices = historyData.map(item => item.Close);

            // Redraw the Chart
            renderChart(dates, closePrices, symbol);

        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Error fetching data. Ensure the FastAPI backend is running on http://127.0.0.1:8000");
            
            // Reset summary fields on error
            statHigh.textContent = "--";
            statLow.textContent = "--";
            statAvg.textContent = "--";
        } finally {
            // Restore UI loading state
            loadBtn.classList.remove("loading");
            loadBtn.disabled = false;
        }
    };

    // 3. Function to draw the chart using Chart.js
    const renderChart = (labels, dataPoints, symbol) => {
        // Destroy old chart if it exists so we can draw a new one
        if (stockChartInstance) {
            stockChartInstance.destroy();
        }

        // Configure a gradient for the chart background to match our theme
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)'); // Blue semi-transparent
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)'); // Transparent at bottom

        // Create the new chart
        stockChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels, // X-axis: Dates
                datasets: [{
                    label: `${symbol} Closing Price`,
                    data: dataPoints, // Y-axis: Prices
                    borderColor: '#3b82f6', // Bright blue line
                    backgroundColor: gradient, // Gradient fill under the line
                    borderWidth: 2,
                    pointBackgroundColor: '#8b5cf6', // Purple dots
                    pointBorderColor: '#ffffff',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true, // Fill the area beneath the line
                    tension: 0.3 // Smooth curves (bezier curve)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#e2e8f0', // Light gray text for legend
                            font: { family: "'Inter', sans-serif", size: 14 }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        titleColor: '#f8fafc',
                        bodyColor: '#e2e8f0',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)', // Subtle grid lines
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: { family: "'Inter', sans-serif" }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: { family: "'Inter', sans-serif" },
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    };

    // 4. Attach event listeners
    loadBtn.addEventListener("click", loadStockData);

    // Initial load for default selected stock (e.g. AAPL)
    loadStockData();
});
