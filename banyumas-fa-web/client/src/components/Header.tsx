import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="site-header">
            <div className="brand">
                <img src="/images/header-logo.png" alt="Persibas logo" className="nav-logo" />
            </div>
            <div className="header-inner">
                <nav className="nav">
                    <ul className="nav-list">
                        <li><a className="nav-link" href="/">Home</a></li>
                        <li><a className="nav-link" href="/teams">Tim</a></li>
                        <li><a className="nav-link" href="/galeri">Galeri</a></li>
                        <li><a className="nav-link" href="/klub">Klub</a></li>
                        <li><a className="nav-link" href="/pertandingan">Pertandingan</a></li>
                        <li><a className="nav-link" href="/login">Login</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;