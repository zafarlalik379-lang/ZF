import React from 'react';
import type { Page } from '../types';

interface HomeProps {
    navigate: (page: Page) => void;
}

const FeatureCard: React.FC<{
    title: string;
    description: string;
    // Fix: Specify that the icon prop is a React element that accepts a className.
    icon: React.ReactElement<{ className?: string }>;
    onClick: () => void;
}> = ({ title, description, icon, onClick }) => (
    <div 
        className="bg-surface/50 rounded-2xl p-8 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-primary/40 border border-slate-700 hover:border-primary/50 hover:-translate-y-2 group"
        onClick={onClick}
    >
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/50">
            {React.cloneElement(icon, { className: "h-8 w-8" })}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-text-primary">{title}</h3>
        <p className="text-text-secondary leading-relaxed">{description}</p>
    </div>
);

const Home: React.FC<HomeProps> = ({ navigate }) => {
    return (
        <div className="space-y-12 animate-fade-in">
            <div className="relative text-center p-12 overflow-hidden bg-surface rounded-3xl border border-slate-800">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_farthest-side,theme(colors.primary/0.15),theme(colors.secondary/0.15),transparent)] animate-spin-slow"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">Welcome to ZF Image Expert</h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Your AI suite for visual creativity. Generate and edit breathtaking images to unlock your full potential.
                    </p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 gap-8 md:max-w-xl mx-auto">
                <FeatureCard
                    title="Image Studio"
                    description="Bring your ideas to life by creating stunning visuals from text, or professionally edit your existing photos with AI."
                    icon={<ImageIcon />}
                    onClick={() => navigate('image')}
                />
            </div>
        </div>
    );
};

// --- ICONS ---
const ImageIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

export default Home;
