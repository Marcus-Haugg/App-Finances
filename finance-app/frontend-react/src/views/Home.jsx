import React from 'react';
import Card from '../components/ui/Card';
import './Home.css';

// SVG Icons
const BellIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
);

const ArrowUpIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline>
    </svg>
);

const ArrowDownIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline>
    </svg>
);

const ChartBarIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
);

const Home = () => {
    // Mock data
    const transactions = [
        { id: 1, category: 'Alimentação', icon: '🍔', date: '24/04', amount: -250.00, type: 'expense' },
        { id: 2, category: 'Transporte', icon: '🚌', date: '23/04', amount: -30.00, type: 'expense' },
        { id: 3, category: 'Lazer', icon: '🍿', date: '22/04', amount: -100.00, type: 'expense' },
        { id: 4, category: 'Salário', icon: '💰', date: '20/04', amount: 4000.00, type: 'income' },
    ];

    return (
        <div className="home-view">
            <header className="home-header">
                <h1 className="home-title">Dashboard</h1>
                <div className="notification-icon">
                    <BellIcon />
                </div>
            </header>

            <Card className="balance-card">
                <span className="balance-label">Saldo Atual</span>
                <h2 className="balance-amount">R$ 2.350,00</h2>
            </Card>

            <div className="summary-grid">
                <div className="summary-card">
                    <div className="summary-content">
                        <span className="summary-label">Ganhos</span>
                        <span className="summary-value" style={{ color: 'var(--primary)' }}>R$ 4.000,00</span>
                    </div>
                    <div className="summary-icon-container income">
                        <ArrowUpIcon />
                    </div>
                </div>
                <div className="summary-card">
                    <div className="summary-content">
                        <span className="summary-label">Gastos</span>
                        <span className="summary-value" style={{ color: 'var(--danger)' }}>R$ 1.650,00</span>
                    </div>
                    <div className="summary-icon-container expense">
                        <ArrowDownIcon />
                    </div>
                </div>
            </div>

            <Card className="economy-card">
                <div className="economy-header">
                    <span className="summary-label">Economia do Mês</span>
                    <span className="economy-value">R$ 2.350,00</span>
                </div>
                {/* Mock Chart */}
                <div className="chart-container">
                    <div className="chart-bar" style={{ height: '30%' }}></div>
                    <div className="chart-bar" style={{ height: '50%' }}></div>
                    <div className="chart-bar" style={{ height: '40%' }}></div>
                    <div className="chart-bar" style={{ height: '70%' }}></div>
                    <div className="chart-bar active" style={{ height: '60%', backgroundColor: 'var(--info)', opacity: 1 }}></div>
                    <div className="chart-bar" style={{ height: '80%' }}></div>
                </div>
            </Card>


            <div className="section-header">
                <h3 className="section-title">Transações</h3>
                <span className="see-all">Ver tudo</span>
            </div>

            <div className="transaction-list">
                {transactions.map(t => (
                    <Card key={t.id} className="transaction-item">
                        <div className="t-left">
                            <div className="t-icon">{t.icon}</div>
                            <div className="t-info">
                                <span className="t-category">{t.category}</span>
                                <span className="t-date">{t.date}</span>
                            </div>
                        </div>
                        <span className={`t-amount ${t.type}`}>
                            {t.type === 'expense' ? '- ' : '+ '}
                            R$ {Math.abs(t.amount).toFixed(2).replace('.', ',')}
                        </span>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Home;
