import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header style={{ background: '#333', color: '#fff', padding: '1rem 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Finance App</h1>
                <nav>
                    <Link to="/" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Dashboard</Link>
                    <Link to="/transactions" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Transações</Link>
                    <Link to="/summary" style={{ color: '#fff', margin: '0 10px', textDecoration: 'none' }}>Resumo</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
