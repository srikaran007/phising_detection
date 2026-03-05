import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Link as LinkIcon, MessageSquareWarning, Image } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                {/* Main Hero */}
                <div className="flex justify-center mb-8">
                    <div className="relative">
                        <div className="absolute inset-0 bg-cyber-accent opacity-20 blur-xl rounded-full animate-pulse-slow"></div>
                        <Shield className="h-32 w-32 text-cyber-accent relative z-10 animate-glow" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                    <span className="block text-cyber-text">Welcome to</span>
                    <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyber-accent to-cyber-safe">
                        Cyber Safety AI
                    </span>
                </h1>

                <p className="mt-4 text-xl text-cyber-muted max-w-2xl mx-auto">
                    Advanced threat intelligence platform. Detect phishing URLs, scam SMS messages, and malicious screenshots using state-of-the-art machine learning models.
                </p>

                {/* Action Cards */}
                <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-5xl mx-auto">
                    {/* URL Scanner */}
                    <Link to="/scan-url" className="cyber-card group flex flex-col items-center text-center">
                        <div className="p-4 rounded-full bg-cyber-darker text-cyber-accent group-hover:scale-110 transition-transform duration-300 mb-4">
                            <LinkIcon className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-cyber-text mb-2">URL Scanner</h3>
                        <p className="text-cyber-muted text-sm">
                            Analyze links instantly to detect malicious domains and phishing attempts.
                        </p>
                    </Link>

                    {/* SMS Scanner */}
                    <Link to="/scan-sms" className="cyber-card group flex flex-col items-center text-center">
                        <div className="p-4 rounded-full bg-cyber-darker text-cyber-accent group-hover:scale-110 transition-transform duration-300 mb-4">
                            <MessageSquareWarning className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-cyber-text mb-2">SMS Scanner</h3>
                        <p className="text-cyber-muted text-sm">
                            Paste suspicious text messages to identify scams, fraud, and spam.
                        </p>
                    </Link>

                    {/* Screenshot Scanner */}
                    <Link to="/scan-screenshot" className="cyber-card group flex flex-col items-center text-center">
                        <div className="p-4 rounded-full bg-cyber-darker text-cyber-accent group-hover:scale-110 transition-transform duration-300 mb-4">
                            <Image className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-cyber-text mb-2">Screenshot Scanner</h3>
                        <p className="text-cyber-muted text-sm">
                            Upload images. Our AI uses OCR to extract text and analyze for threats.
                        </p>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
