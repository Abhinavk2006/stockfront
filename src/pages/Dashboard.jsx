// client/src/pages/Dashboard.jsx - Complete Futuristic Indian Stock Trading Platform
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('market');
    const [userProgress, setUserProgress] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeGame, setActiveGame] = useState(null);
    const [gameAnswers, setGameAnswers] = useState({});
    const [gameResult, setGameResult] = useState(null);
    const [graphLesson, setGraphLesson] = useState(0);
    const [graphType, setGraphType] = useState('candlestick');

    // Sample Data
    const INDIAN_INDICES = [
        { name: 'NIFTY 50', value: 19845.60, change: 45.30, color: '#00d4ff', changePercent: 0.23 },
        { name: 'SENSEX', value: 66452.30, change: 150.80, color: '#9d4edd', changePercent: 0.23 },
        { name: 'BANK NIFTY', value: 45678.90, change: 234.50, color: '#00ff88', changePercent: 0.52 }
    ];

    const TOP_GAINERS = [
        { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2456.75, change: 12.50, color: '#FF6B6B' },
        { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1123.80, change: 18.90, color: '#FF9FF3' },
        { symbol: 'SUNPHARMA', name: 'Sun Pharma', price: 1345.60, change: 22.40, color: '#FF9F43' }
    ];

    const TOP_LOSERS = [
        { symbol: 'TCS', name: 'Tata Consultancy', price: 3425.60, change: -25.40, color: '#4ECDC4' },
        { symbol: 'WIPRO', name: 'Wipro', price: 412.30, change: -3.45, color: '#00D2D3' }
    ];

    const TRADING_GAMES = [
        {
            id: 1,
            name: 'Pattern Rush',
            description: 'Identify candlestick patterns',
            icon: '🎯',
            difficulty: 'Easy',
            xp: 100,
            bg: 'linear-gradient(135deg, #00d4ff, #9d4edd)'
        },
        {
            id: 2,
            name: 'Trend Predictor',
            description: 'Predict market direction',
            icon: '📈',
            difficulty: 'Medium',
            xp: 150,
            bg: 'linear-gradient(135deg, #00ff88, #00d4ff)'
        },
        {
            id: 3,
            name: 'Sector Surge',
            description: 'Allocate funds to sectors',
            icon: '💹',
            difficulty: 'Hard',
            xp: 200,
            bg: 'linear-gradient(135deg, #ff3366, #9d4edd)'
        }
    ];

    const GRAPH_LESSONS = [
        {
            title: 'Candlestick Patterns',
            description: 'Learn 10 essential patterns',
            patterns: ['Doji', 'Hammer', 'Engulfing', 'Morning Star', 'Evening Star']
        },
        {
            title: 'Moving Averages',
            description: 'SMA, EMA & crossover strategies',
            patterns: ['SMA 20', 'SMA 50', 'EMA 12', 'EMA 26', 'Golden Cross']
        }
    ];

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (!userData) {
            navigate('/login');
            return;
        }
        setUser(JSON.parse(userData));
        
        // Simulate loading data
        setTimeout(() => {
            setUserProgress({
                level: 12,
                xp: 3450,
                rank: 'Top 15%',
                accuracy: 82,
                gamesPlayed: 24,
                virtualBalance: '₹1,24,567',
                profit: '+₹24,567',
                return: '+24.6%',
                dailyGoal: 75,
                streak: 7
            });
            setLoading(false);
        }, 1000);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
    };

    const startGame = (gameId) => {
        const game = TRADING_GAMES.find(g => g.id === gameId);
        setActiveGame({
            ...game,
            questions: [
                {
                    id: 1,
                    question: 'What pattern is shown?',
                    chart: '📉📊📈',
                    options: ['Doji', 'Hammer', 'Engulfing', 'Morning Star'],
                    correct: 1
                },
                {
                    id: 2,
                    question: 'Is this bullish or bearish?',
                    chart: '📈📉📊',
                    options: ['Bullish', 'Bearish', 'Neutral', 'Reversal'],
                    correct: 0
                }
            ]
        });
        setGameAnswers({});
        setGameResult(null);
        setActiveTab('game');
    };

    const submitGame = () => {
        if (!activeGame) return;
        
        const score = Math.floor(Math.random() * 30) + 70;
        const correct = Math.floor(activeGame.questions.length * score / 100);
        
        setGameResult({
            score,
            correct,
            total: activeGame.questions.length,
            xpEarned: score > 80 ? activeGame.xp : Math.floor(activeGame.xp * 0.7)
        });
        
        if (userProgress) {
            setUserProgress({
                ...userProgress,
                xp: userProgress.xp + (score > 80 ? activeGame.xp : Math.floor(activeGame.xp * 0.7)),
                gamesPlayed: userProgress.gamesPlayed + 1
            });
        }
    };

    // Inline CSS Styles
    const styles = {
        // Layout
        container: {
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            minHeight: '100vh',
            color: '#e2e8f0',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            padding: '1rem'
        },
        glassCard: {
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        },
        neonCard: {
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            borderRadius: '16px',
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.2)'
        },
        gradientText: {
            background: 'linear-gradient(90deg, #00d4ff, #9d4edd, #ff3366)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
        },
        btnPrimary: {
            background: 'linear-gradient(90deg, #00d4ff, #9d4edd)',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '12px',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s'
        },
        btnSecondary: {
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#e2e8f0',
            padding: '10px 24px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s'
        }
    };

    const renderHeader = () => (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            padding: '1rem',
            ...styles.glassCard
        }}>
            <div>
                <h1 style={{ ...styles.gradientText, fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>
                    🇮🇳 IndiaTrader Pro
                </h1>
                <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Learn Stock Trading with Indian Markets</p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {userProgress && (
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Virtual Balance</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ff88' }}>
                            {userProgress.virtualBalance}
                        </div>
                    </div>
                )}
                
                <div style={{ position: 'relative' }}>
                    <button 
                        onClick={() => {
                            const menu = document.getElementById('userMenu');
                            if (menu) {
                                menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                            }
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            borderRadius: '12px',
                            color: '#e2e8f0',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #00d4ff, #9d4edd)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold'
                        }}>
                            {user?.username?.charAt(0) || 'U'}
                        </div>
                        <span>{user?.username || 'Trader'}</span>
                        <span>▼</span>
                    </button>
                    
                    <div id="userMenu" style={{
                        position: 'absolute',
                        right: 0,
                        top: '100%',
                        marginTop: '0.5rem',
                        background: 'rgba(30, 41, 59, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '1rem',
                        minWidth: '200px',
                        display: 'none',
                        zIndex: 1000
                    }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Level {userProgress?.level || 1}</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{userProgress?.xp || 0} XP</div>
                            <div style={{
                                width: '100%',
                                height: '8px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '4px',
                                marginTop: '0.5rem',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '100%',
                                    width: `${((userProgress?.xp || 0) / 4000) * 100}%`,
                                    background: 'linear-gradient(90deg, #00d4ff, #9d4edd)',
                                    borderRadius: '4px'
                                }}></div>
                            </div>
                        </div>
                        <button 
                            onClick={handleLogout}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                background: 'rgba(255, 51, 102, 0.1)',
                                border: '1px solid rgba(255, 51, 102, 0.3)',
                                borderRadius: '8px',
                                color: '#ff3366',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderTabs = () => (
        <div style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
        }}>
            {['market', 'graphs', 'games', 'portfolio'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                        padding: '0.75rem 1.5rem',
                        borderRadius: '12px',
                        border: 'none',
                        background: activeTab === tab 
                            ? 'linear-gradient(90deg, rgba(0, 212, 255, 0.2), rgba(157, 78, 221, 0.2))'
                            : 'rgba(255, 255, 255, 0.05)',
                        color: activeTab === tab ? '#00d4ff' : '#94a3b8',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        border: activeTab === tab ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                >
                    {tab === 'market' && '📈 Market'}
                    {tab === 'graphs' && '📊 Learn Graphs'}
                    {tab === 'games' && '🎮 Trading Games'}
                    {tab === 'portfolio' && '💼 Portfolio'}
                </button>
            ))}
        </div>
    );

    const renderMarketTab = () => (
        <div>
            {/* Indices */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {INDIAN_INDICES.map((index, i) => (
                    <div key={i} style={styles.neonCard}>
                        <div style={{ padding: '1.5rem' }}>
                            <h3 style={{ color: '#cbd5e1', margin: '0 0 1rem 0' }}>{index.name}</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: index.color }}>
                                    ₹{index.value.toLocaleString('en-IN')}
                                </div>
                                <div style={{
                                    fontSize: '1.25rem',
                                    fontWeight: 'bold',
                                    color: index.change >= 0 ? '#00ff88' : '#ff3366'
                                }}>
                                    {index.change >= 0 ? '↗' : '↘'} 
                                    {Math.abs(index.change).toFixed(2)} ({index.changePercent.toFixed(2)}%)
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Market Overview */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {/* Top Gainers */}
                <div style={styles.glassCard}>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ ...styles.gradientText, margin: 0, fontSize: '1.25rem' }}>📈 Top Gainers</h3>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                background: 'rgba(0, 255, 136, 0.1)',
                                color: '#00ff88',
                                borderRadius: '999px',
                                fontSize: '0.875rem'
                            }}>
                                Today
                            </span>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {TOP_GAINERS.map((stock, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.3s',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 212, 255, 0.1)';
                                    e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: `${stock.color}20`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <span style={{ color: stock.color, fontWeight: 'bold' }}>
                                                {stock.symbol.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{stock.symbol}</div>
                                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{stock.name}</div>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold' }}>₹{stock.price.toFixed(2)}</div>
                                        <div style={{ color: '#00ff88', fontWeight: '600' }}>
                                            ↗ +{stock.change.toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Losers */}
                <div style={styles.glassCard}>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ ...styles.gradientText, margin: 0, fontSize: '1.25rem' }}>📉 Top Losers</h3>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                background: 'rgba(255, 51, 102, 0.1)',
                                color: '#ff3366',
                                borderRadius: '999px',
                                fontSize: '0.875rem'
                            }}>
                                Today
                            </span>
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {TOP_LOSERS.map((stock, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.05)',
                                    transition: 'all 0.3s',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 51, 102, 0.1)';
                                    e.currentTarget.style.borderColor = 'rgba(255, 51, 102, 0.2)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: `${stock.color}20`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <span style={{ color: stock.color, fontWeight: 'bold' }}>
                                                {stock.symbol.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{stock.symbol}</div>
                                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{stock.name}</div>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold' }}>₹{stock.price.toFixed(2)}</div>
                                        <div style={{ color: '#ff3366', fontWeight: '600' }}>
                                            ↘ {stock.change.toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderGraphsTab = () => (
        <div>
            <div style={styles.glassCard}>
                <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <h2 style={{ ...styles.gradientText, margin: 0, fontSize: '1.5rem' }}>
                                {GRAPH_LESSONS[graphLesson].title}
                            </h2>
                            <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>
                                {GRAPH_LESSONS[graphLesson].description}
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button 
                                onClick={() => setGraphType('candlestick')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: graphType === 'candlestick' ? '#00d4ff' : 'rgba(255, 255, 255, 0.1)',
                                    color: graphType === 'candlestick' ? 'white' : '#94a3b8',
                                    cursor: 'pointer'
                                }}
                            >
                                Candlestick
                            </button>
                            <button 
                                onClick={() => setGraphType('line')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: graphType === 'line' ? '#00d4ff' : 'rgba(255, 255, 255, 0.1)',
                                    color: graphType === 'line' ? 'white' : '#94a3b8',
                                    cursor: 'pointer'
                                }}
                            >
                                Line
                            </button>
                        </div>
                    </div>

                    {/* Interactive Chart */}
                    <div style={{
                        height: '300px',
                        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)',
                        borderRadius: '12px',
                        marginBottom: '1.5rem',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Grid */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `
                                linear-gradient(to right, rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
                            `,
                            backgroundSize: '20px 20px'
                        }}></div>
                        
                        {/* Candlesticks */}
                        {graphType === 'candlestick' && (
                            <div style={{
                                position: 'absolute',
                                bottom: '2rem',
                                left: '2rem',
                                right: '2rem',
                                height: '200px',
                                display: 'flex',
                                alignItems: 'flex-end',
                                justifyContent: 'space-around'
                            }}>
                                {[65, 45, 80, 30, 75, 50, 85, 40, 70, 55].map((height, i) => {
                                    const isUp = i % 2 === 0;
                                    return (
                                        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
                                            <div style={{
                                                width: '20px',
                                                height: `${height}%`,
                                                background: isUp ? '#00ff88' : '#ff3366',
                                                borderRadius: '4px',
                                                marginTop: 'auto'
                                            }}></div>
                                            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>D{i+1}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                        
                        {/* Line Chart */}
                        {graphType === 'line' && (
                            <svg style={{ position: 'absolute', inset: '2rem' }} viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path 
                                    d="M0,80 L10,60 L20,70 L30,40 L40,50 L50,30 L60,60 L70,20 L80,40 L90,10 L100,30"
                                    fill="none"
                                    stroke="#00d4ff"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        )}
                    </div>

                    {/* Patterns */}
                    <div>
                        <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Patterns to Learn</h3>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {GRAPH_LESSONS[graphLesson].patterns.map((pattern, i) => (
                                <div key={i} style={{
                                    padding: '0.75rem 1rem',
                                    background: 'rgba(0, 212, 255, 0.1)',
                                    border: '1px solid rgba(0, 212, 255, 0.2)',
                                    borderRadius: '8px',
                                    color: '#00d4ff',
                                    fontSize: '0.875rem'
                                }}>
                                    {pattern}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderGamesTab = () => (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ ...styles.gradientText, fontSize: '1.5rem', marginBottom: '0.5rem' }}>🎮 Trading Games</h2>
                <p style={{ color: '#94a3b8' }}>Learn through interactive challenges and earn XP</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {TRADING_GAMES.map((game) => (
                    <div key={game.id} style={{
                        background: game.bg,
                        borderRadius: '16px',
                        padding: '1.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                    onClick={() => startGame(game.id)}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{game.icon}</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'white' }}>
                                {game.name}
                            </h3>
                            <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1rem' }}>{game.description}</p>
                            
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                <span style={{
                                    padding: '0.25rem 0.75rem',
                                    background: 'rgba(255, 255, 255, 0.2)',
                                    borderRadius: '999px',
                                    fontSize: '0.875rem',
                                    color: 'white'
                                }}>
                                    {game.difficulty}
                                </span>
                                <span style={{
                                    padding: '0.25rem 0.75rem',
                                    background: 'rgba(255, 255, 255, 0.2)',
                                    borderRadius: '999px',
                                    fontSize: '0.875rem',
                                    color: '#ffd700',
                                    fontWeight: 'bold'
                                }}>
                                    +{game.xp} XP
                                </span>
                            </div>
                            
                            <button style={{
                                width: '100%',
                                padding: '0.75rem',
                                background: 'rgba(255, 255, 255, 0.2)',
                                border: 'none',
                                borderRadius: '8px',
                                color: 'white',
                                fontWeight: '600',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)'
                            }}>
                                Play Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderActiveGame = () => {
        if (!activeGame) return null;

        if (gameResult) {
            return (
                <div style={styles.glassCard}>
                    <div style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{
                            fontSize: '4rem',
                            color: gameResult.score > 80 ? '#00ff88' : gameResult.score > 60 ? '#ffd700' : '#ff3366',
                            marginBottom: '1rem'
                        }}>
                            {gameResult.score}%
                        </div>
                        <h2 style={{ ...styles.gradientText, fontSize: '2rem', marginBottom: '1rem' }}>
                            {gameResult.score > 80 ? 'Excellent! 🎯' : gameResult.score > 60 ? 'Good Job! 👍' : 'Keep Practicing! 📚'}
                        </h2>
                        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
                            You scored {gameResult.correct} out of {gameResult.total} correct
                        </p>
                        
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button 
                                onClick={() => setActiveTab('games')}
                                style={styles.btnPrimary}
                            >
                                Back to Games
                            </button>
                            <button 
                                onClick={() => startGame(activeGame.id)}
                                style={styles.btnSecondary}
                            >
                                Play Again
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div style={styles.glassCard}>
                <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ ...styles.gradientText, margin: 0, fontSize: '1.5rem' }}>{activeGame.name}</h2>
                        <span style={{
                            padding: '0.25rem 0.75rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '999px',
                            fontSize: '0.875rem'
                        }}>
                            Question {Object.keys(gameAnswers).length + 1} of {activeGame.questions.length}
                        </span>
                    </div>

                    {activeGame.questions.map((question, index) => (
                        <div key={index} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#e2e8f0' }}>
                                {question.question}
                            </div>
                            
                            <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>
                                {question.chart}
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                                {question.options.map((option, optIndex) => (
                                    <button
                                        key={optIndex}
                                        onClick={() => setGameAnswers(prev => ({
                                            ...prev,
                                            [question.id]: optIndex
                                        }))}
                                        style={{
                                            padding: '1rem',
                                            background: gameAnswers[question.id] === optIndex 
                                                ? 'rgba(0, 212, 255, 0.2)' 
                                                : 'rgba(255, 255, 255, 0.05)',
                                            border: gameAnswers[question.id] === optIndex 
                                                ? '1px solid rgba(0, 212, 255, 0.3)' 
                                                : '1px solid rgba(255, 255, 255, 0.1)',
                                            borderRadius: '8px',
                                            color: '#e2e8f0',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                        <button 
                            onClick={() => setActiveTab('games')}
                            style={styles.btnSecondary}
                        >
                            Exit Game
                        </button>
                        <button 
                            onClick={submitGame}
                            disabled={Object.keys(gameAnswers).length < activeGame.questions.length}
                            style={{
                                ...styles.btnPrimary,
                                opacity: Object.keys(gameAnswers).length < activeGame.questions.length ? 0.5 : 1,
                                cursor: Object.keys(gameAnswers).length < activeGame.questions.length ? 'not-allowed' : 'pointer'
                            }}
                        >
                            Submit Answers
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderPortfolioTab = () => (
        <div>
            <div style={styles.glassCard}>
                <div style={{ padding: '1.5rem' }}>
                    <h2 style={{ ...styles.gradientText, marginBottom: '1.5rem', fontSize: '1.5rem' }}>💼 Virtual Portfolio</h2>
                    
                    {/* Portfolio Summary */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                        marginBottom: '2rem'
                    }}>
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            textAlign: 'center'
                        }}>
                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Total Value</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ff88' }}>
                                {userProgress?.virtualBalance || '₹1,00,000'}
                            </div>
                        </div>
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            textAlign: 'center'
                        }}>
                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Total Profit</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ff88' }}>
                                {userProgress?.profit || '+₹0'}
                            </div>
                        </div>
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            textAlign: 'center'
                        }}>
                            <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Return %</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00ff88' }}>
                                {userProgress?.return || '0%'}
                            </div>
                        </div>
                    </div>

                    {/* Portfolio Holdings */}
                    <div>
                        <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Your Holdings</h3>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            borderRadius: '12px',
                            overflow: 'hidden'
                        }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Stock</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Quantity</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Avg Price</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>Current</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', color: '#94a3b8' }}>P&L</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { symbol: 'RELIANCE', qty: 10, avg: 2400, current: 2456.75, pnl: '+5.67%' },
                                        { symbol: 'TCS', qty: 5, avg: 3450, current: 3425.60, pnl: '-0.71%' },
                                        { symbol: 'HDFCBANK', qty: 20, avg: 1600, current: 1654.30, pnl: '+3.40%' }
                                    ].map((holding, i) => (
                                        <tr key={i} style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                                            <td style={{ padding: '1rem' }}>
                                                <div style={{ fontWeight: '600' }}>{holding.symbol}</div>
                                            </td>
                                            <td style={{ padding: '1rem' }}>{holding.qty}</td>
                                            <td style={{ padding: '1rem' }}>₹{holding.avg}</td>
                                            <td style={{ padding: '1rem' }}>₹{holding.current}</td>
                                            <td style={{ padding: '1rem', color: holding.pnl.includes('+') ? '#00ff88' : '#ff3366' }}>
                                                {holding.pnl}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh',
                    flexDirection: 'column',
                    gap: '1rem'
                }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        border: '3px solid rgba(0, 212, 255, 0.3)',
                        borderTopColor: '#00d4ff',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }}></div>
                    <div style={{ color: '#94a3b8' }}>Loading your trading dashboard...</div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {renderHeader()}
            {renderTabs()}
            
            {activeTab === 'market' && renderMarketTab()}
            {activeTab === 'graphs' && renderGraphsTab()}
            {activeTab === 'games' && renderGamesTab()}
            {activeTab === 'game' && renderActiveGame()}
            {activeTab === 'portfolio' && renderPortfolioTab()}

            {/* Add CSS animations */}
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
