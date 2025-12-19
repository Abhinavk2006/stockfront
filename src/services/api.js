// client/src/services/api.js - INDIAN STOCKS EDITION
import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// INDIAN STOCK MARKET DATA
const INDIAN_STOCKS = {
    'RELIANCE': {
        name: 'Reliance Industries Ltd.',
        price: 2456.75,
        change: 12.50,
        changePercent: 0.51,
        sector: 'Conglomerate',
        marketCap: '₹15.8L Cr',
        peRatio: 24.5,
        divYield: 0.41
    },
    'TCS': {
        name: 'Tata Consultancy Services Ltd.',
        price: 3425.60,
        change: -25.40,
        changePercent: -0.74,
        sector: 'IT Services',
        marketCap: '₹12.5L Cr',
        peRatio: 31.2,
        divYield: 1.32
    },
    'HDFCBANK': {
        name: 'HDFC Bank Ltd.',
        price: 1654.30,
        change: 8.75,
        changePercent: 0.53,
        sector: 'Banking',
        marketCap: '₹11.9L Cr',
        peRatio: 18.7,
        divYield: 0.91
    },
    'INFY': {
        name: 'Infosys Ltd.',
        price: 1450.25,
        change: 15.20,
        changePercent: 1.06,
        sector: 'IT Services',
        marketCap: '₹6.1L Cr',
        peRatio: 27.8,
        divYield: 2.15
    },
    'ICICIBANK': {
        name: 'ICICI Bank Ltd.',
        price: 985.45,
        change: 5.60,
        changePercent: 0.57,
        sector: 'Banking',
        marketCap: '₹6.9L Cr',
        peRatio: 16.3,
        divYield: 0.68
    },
    'BHARTIARTL': {
        name: 'Bharti Airtel Ltd.',
        price: 1123.80,
        change: 18.90,
        changePercent: 1.71,
        sector: 'Telecom',
        marketCap: '₹6.4L Cr',
        peRatio: 56.4,
        divYield: 0.28
    },
    'ITC': {
        name: 'ITC Ltd.',
        price: 425.65,
        change: 3.25,
        changePercent: 0.77,
        sector: 'FMCG',
        marketCap: '₹5.3L Cr',
        peRatio: 25.6,
        divYield: 2.89
    },
    'SBIN': {
        name: 'State Bank of India',
        price: 623.40,
        change: 4.80,
        changePercent: 0.78,
        sector: 'Banking',
        marketCap: '₹5.6L Cr',
        peRatio: 9.8,
        divYield: 0.72
    },
    'WIPRO': {
        name: 'Wipro Ltd.',
        price: 412.30,
        change: -3.45,
        changePercent: -0.83,
        sector: 'IT Services',
        marketCap: '₹2.1L Cr',
        peRatio: 19.4,
        divYield: 1.45
    },
    'SUNPHARMA': {
        name: 'Sun Pharmaceutical Industries Ltd.',
        price: 1345.60,
        change: 22.40,
        changePercent: 1.69,
        sector: 'Pharmaceuticals',
        marketCap: '₹3.2L Cr',
        peRatio: 34.7,
        divYield: 0.92
    }
};

const INDIAN_INDICES = {
    'NIFTY50': {
        name: 'Nifty 50',
        value: 19845.60,
        change: 45.30,
        changePercent: 0.23
    },
    'SENSEX': {
        name: 'BSE Sensex',
        value: 66452.30,
        change: 150.80,
        changePercent: 0.23
    },
    'BANKNIFTY': {
        name: 'Bank Nifty',
        value: 45678.90,
        change: 234.50,
        changePercent: 0.52
    },
    'NIFTYIT': {
        name: 'Nifty IT',
        value: 32456.70,
        change: -120.40,
        changePercent: -0.37
    }
};

// Mock APIs for Indian Market
const mockStockAPI = {
    // 1. INDIAN MARKET DATA
    getIndianMarketData: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: {
                        indices: INDIAN_INDICES,
                        topGainers: [
                            { symbol: 'BHARTIARTL', ...INDIAN_STOCKS.BHARTIARTL },
                            { symbol: 'SUNPHARMA', ...INDIAN_STOCKS.SUNPHARMA },
                            { symbol: 'RELIANCE', ...INDIAN_STOCKS.RELIANCE }
                        ],
                        topLosers: [
                            { symbol: 'TCS', ...INDIAN_STOCKS.TCS },
                            { symbol: 'WIPRO', ...INDIAN_STOCKS.WIPRO }
                        ],
                        activeSectors: [
                            { name: 'Banking', change: 0.67 },
                            { name: 'Pharma', change: 1.25 },
                            { name: 'FMCG', change: 0.42 },
                            { name: 'IT', change: -0.31 }
                        ]
                    }
                });
            }, 300);
        });
    },

    // 2. INTERACTIVE GRAPH LEARNING
    getGraphLesson: (lessonId) => {
        const lessons = {
            1: {
                id: 1,
                title: 'Candlestick Patterns in Indian Markets',
                description: 'Learn to read price action using candlestick charts',
                graphType: 'candlestick',
                data: generateCandlestickData('RELIANCE'),
                patterns: [
                    {
                        name: 'Doji',
                        description: 'Indecision in market - opening and closing prices are almost equal',
                        image: '📊',
                        example: 'Often seen before trend reversals',
                        indianExample: 'Observed in RELIANCE before breakout in 2023'
                    },
                    {
                        name: 'Hammer',
                        description: 'Bullish reversal pattern with small body and long lower wick',
                        image: '🔨',
                        example: 'Signals potential upward movement',
                        indianExample: 'HDFCBANK showed this before 15% rally'
                    }
                ]
            },
            2: {
                id: 2,
                title: 'Moving Averages & Trends',
                description: 'Understand trend analysis using moving averages',
                graphType: 'line',
                data: generateMovingAverageData('TCS'),
                indicators: [
                    {
                        name: 'SMA 50',
                        description: '50-day Simple Moving Average - medium-term trend',
                        calculation: 'Average of last 50 closing prices',
                        use: 'Trend identification and support/resistance'
                    },
                    {
                        name: 'EMA 20',
                        description: '20-day Exponential Moving Average - short-term trend',
                        calculation: 'Weighted average giving more importance to recent prices',
                        use: 'Entry/Exit signals'
                    }
                ]
            }
        };
        
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ data: lessons[lessonId] || lessons[1] });
            }, 200);
        });
    },

    // 3. GAMES FOR LEARNING
    getGames: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: [
                        {
                            id: 1,
                            name: 'Pattern Recognition Challenge',
                            description: 'Identify candlestick patterns in real-time',
                            difficulty: 'Beginner',
                            duration: '5 min',
                            xpReward: 100,
                            stock: 'RELIANCE',
                            type: 'pattern'
                        },
                        {
                            id: 2,
                            name: 'Trend Prediction Game',
                            description: 'Predict next day movement based on technical indicators',
                            difficulty: 'Intermediate',
                            duration: '10 min',
                            xpReward: 200,
                            stock: 'HDFCBANK',
                            type: 'prediction'
                        },
                        {
                            id: 3,
                            name: 'Sector Rotation Simulator',
                            description: 'Allocate virtual money to different sectors',
                            difficulty: 'Advanced',
                            duration: '15 min',
                            xpReward: 300,
                            type: 'allocation'
                        }
                    ]
                });
            }, 300);
        });
    },

    playPatternGame: (gameId) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const patterns = ['Doji', 'Hammer', 'Engulfing', 'Morning Star', 'Evening Star'];
                const questions = [
                    {
                        id: 1,
                        chartImage: '📉📈',
                        pattern: patterns[Math.floor(Math.random() * patterns.length)],
                        options: patterns,
                        hint: 'Look at the body and wick relationship'
                    },
                    {
                        id: 2,
                        chartImage: '📊🔨',
                        pattern: patterns[Math.floor(Math.random() * patterns.length)],
                        options: patterns,
                        hint: 'Check if it appears at support/resistance'
                    }
                ];
                
                resolve({ data: { gameId, questions } });
            }, 400);
        });
    },

    submitGameAnswers: (gameId, answers) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const score = Math.floor(Math.random() * 30) + 70;
                const xpEarned = score > 80 ? 150 : score > 60 ? 100 : 50;
                
                resolve({
                    data: {
                        gameId,
                        score,
                        correct: Math.floor(answers.length * score / 100),
                        total: answers.length,
                        xpEarned,
                        accuracy: score,
                        feedback: score > 80 ? 
                            'Excellent pattern recognition! 🎯' : 
                            'Good effort! Practice more to improve.'
                    }
                });
            }, 500);
        });
    },

    // 4. VIRTUAL TRADING WITH INDIAN STOCKS
    getIndianStocks: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const stocksArray = Object.entries(INDIAN_STOCKS).map(([symbol, data]) => ({
                    symbol,
                    ...data
                }));
                resolve({ data: stocksArray });
            }, 200);
        });
    },

    getStockDetail: (symbol) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: {
                        symbol,
                        ...INDIAN_STOCKS[symbol] || INDIAN_STOCKS.RELIANCE,
                        historicalData: generateHistoricalData(symbol),
                        news: [
                            { title: `${symbol} Q4 results beat estimates`, impact: 'positive' },
                            { title: 'Brokerage upgrades target price', impact: 'positive' },
                            { title: 'Sector facing headwinds', impact: 'negative' }
                        ]
                    }
                });
            }, 300);
        });
    },

    // 5. LEARNING MODULES - INDIAN CONTEXT
    getLearningModules: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: [
                        {
                            id: 1,
                            title: 'Indian Stock Market Basics',
                            topics: ['NSE/BSE', 'Sensex/Nifty', 'Market Timings', 'Lot Size'],
                            duration: '30 min',
                            completed: true
                        },
                        {
                            id: 2,
                            title: 'Chart Analysis - Indian Patterns',
                            topics: ['Candlestick Patterns', 'Support/Resistance', 'Volume Analysis'],
                            duration: '45 min',
                            completed: false
                        },
                        {
                            id: 3,
                            title: 'Sector Analysis in India',
                            topics: ['Banking Sector', 'IT Sector', 'FMCG Trends', 'Pharma Outlook'],
                            duration: '60 min',
                            completed: false
                        }
                    ]
                });
            }, 300);
        });
    },

    // 6. USER PROGRESS
    getUserProgress: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    data: {
                        xp: 1250,
                        level: 'Intermediate Trader',
                        rank: 'Top 15%',
                        gamesPlayed: 8,
                        accuracy: 78,
                        virtualPortfolio: {
                            balance: '₹1,00,000',
                            invested: '₹65,430',
                            profit: '₹12,450',
                            return: 19.02
                        }
                    }
                });
            }, 300);
        });
    }
};

// Helper functions for data generation
function generateCandlestickData(symbol) {
    const data = [];
    let price = INDIAN_STOCKS[symbol]?.price || 1000;
    
    for (let i = 0; i < 30; i++) {
        const change = (Math.random() - 0.5) * 20;
        const open = price;
        const close = price + change;
        const high = Math.max(open, close) + Math.random() * 15;
        const low = Math.min(open, close) - Math.random() * 15;
        
        data.push({
            time: `Day ${i + 1}`,
            open,
            high,
            low,
            close,
            volume: Math.floor(Math.random() * 1000000) + 500000
        });
        
        price = close;
    }
    
    return data;
}

function generateMovingAverageData(symbol) {
    const data = [];
    let price = INDIAN_STOCKS[symbol]?.price || 1000;
    let sma50 = price;
    let ema20 = price;
    
    for (let i = 0; i < 50; i++) {
        const change = (Math.random() - 0.4) * 15;
        price += change;
        
        // Calculate SMA (simple average of last 50)
        sma50 = i < 50 ? (sma50 * i + price) / (i + 1) : price;
        
        // Calculate EMA
        const multiplier = 2 / (20 + 1);
        ema20 = i === 0 ? price : (price * multiplier) + (ema20 * (1 - multiplier));
        
        data.push({
            time: `Day ${i + 1}`,
            price,
            sma50,
            ema20,
            trend: price > ema20 ? 'uptrend' : price < ema20 ? 'downtrend' : 'neutral'
        });
    }
    
    return data;
}

function generateHistoricalData(symbol) {
    const data = [];
    let price = INDIAN_STOCKS[symbol]?.price || 1000;
    
    for (let i = 0; i < 100; i++) {
        const change = (Math.random() - 0.5) * 25;
        price = Math.max(100, price + change);
        
        data.push({
            date: new Date(Date.now() - (100 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            price: Math.round(price),
            volume: Math.floor(Math.random() * 2000000) + 1000000
        });
    }
    
    return data;
}

// Auth API
const mockAuthAPI = {
    login: (credentials) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (credentials.username === "demo" && credentials.password === "demo123") {
                    resolve({
                        data: {
                            token: "mock-jwt-token-india",
                            user: {
                                id: 1,
                                username: "demo",
                                email: "demo@indiatrader.com",
                                virtualBalance: 100000, // ₹1,00,000
                                level: "Intermediate",
                                rank: "Top 15%",
                                region: "India",
                                currency: "INR"
                            }
                        }
                    });
                } else {
                    reject({
                        response: {
                            data: { error: "Invalid credentials" },
                            status: 401
                        }
                    });
                }
            }, 1000);
        });
    }
};

// Export APIs
export const authAPI = {
    login: mockAuthAPI.login,
    register: (userData) => api.post('/auth/register', userData),
    logout: () => api.post('/auth/logout')
};

export const stockAPI = mockStockAPI;

export default api;