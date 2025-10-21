import React, { useState, useCallback } from 'react';
import type { Page } from './types';
import Home from './components/Home';
import ImageStudio from './components/ImageStudio';
import InfoPages from './components/InfoPages';

const Logo = () => (
    <div className="flex items-center space-x-3">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform hover:rotate-12 transition-transform duration-300">
            <path d="M6 3L12 12L6 21" stroke="#DB2777" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 3L12 12L18 21" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h1 className="text-2xl font-bold text-text-primary tracking-wider">ZF Image Expert</h1>
    </div>
);

const NavItem: React.FC<{
    label: string;
    // Fix: Specify that the icon prop is a React element that accepts a className.
    icon: React.ReactElement<{ className?: string }>;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center w-full px-4 py-3 text-left transition-all duration-300 rounded-lg group ${
            isActive
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                : 'text-text-secondary hover:bg-surface/80 hover:text-text-primary'
        }`}
    >
        {React.cloneElement(icon, { className: `h-6 w-6 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}` })}
        <span className="ml-4 font-medium">{label}</span>
    </button>
);

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');

    const navigate = useCallback((page: Page) => {
        setCurrentPage(page);
    }, []);

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home navigate={navigate} />;
            case 'image':
                return <ImageStudio />;
            case 'about':
            case 'terms':
            case 'privacy':
                return <InfoPages page={currentPage} />;
            default:
                return <Home navigate={navigate} />;
        }
    };

    const navItems = [
        { id: 'home', label: 'Home', icon: <HomeIcon /> },
        { id: 'image', label: 'Image Studio', icon: <ImageIcon /> },
        { id: 'about', label: 'About Us', icon: <InfoIcon /> },
        { id: 'terms', label: 'Terms of Service', icon: <DocIcon /> },
        { id: 'privacy', label: 'Privacy Policy', icon: <ShieldIcon /> },
    ];

    return (
        <div className="flex h-screen bg-gradient-to-br from-background via-slate-900 to-background font-sans">
            <aside className="w-64 bg-surface/30 backdrop-blur-xl border-r border-slate-800 p-4 flex flex-col justify-between">
                <div>
                    <div className="mb-10 px-2">
                        <Logo />
                    </div>
                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <NavItem
                                key={item.id}
                                label={item.label}
                                icon={item.icon}
                                isActive={currentPage === item.id}
                                onClick={() => navigate(item.id as Page)}
                            />
                        ))}
                    </nav>
                </div>
                 <footer className="text-center text-xs text-text-secondary p-4">
                    © {new Date().getFullYear()} ZF Image Expert. All rights reserved.
                </footer>
            </aside>
            <main className="flex-1 overflow-y-auto p-8">
                {renderPage()}
            </main>
        </div>
    );
};

// --- ICONS ---
const HomeIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const ImageIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const InfoIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const DocIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
const ShieldIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;

export default App;
