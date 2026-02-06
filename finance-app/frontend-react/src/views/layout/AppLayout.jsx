import { Outlet, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const AppLayout = () => {
    return (
        <div className="app-layout">
            <Header />
            <main className="container" style={{ padding: '20px 0', minHeight: '80vh' }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default AppLayout;
