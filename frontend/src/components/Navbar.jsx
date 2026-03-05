import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, Link, MessageSquareWarning, Image } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-cyber-dark/80 border-b border-cyber-accent/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <NavLink to="/" className="flex items-center gap-2">
                            <Shield className="h-8 w-8 text-cyber-accent animate-pulse-slow" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyber-accent to-cyber-safe">
                                Cyber Safety AI
                            </span>
                        </NavLink>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <NavLink
                                to="/scan-url"
                                className={({ isActive }) =>
                                    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                        ? 'bg-cyber-accent/10 text-cyber-accent'
                                        : 'text-cyber-text hover:bg-cyber-cardHover hover:text-cyber-accent'
                                    }`
                                }
                            >
                                <Link className="h-4 w-4" />
                                URL Scanner
                            </NavLink>

                            <NavLink
                                to="/scan-sms"
                                className={({ isActive }) =>
                                    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                        ? 'bg-cyber-accent/10 text-cyber-accent'
                                        : 'text-cyber-text hover:bg-cyber-cardHover hover:text-cyber-accent'
                                    }`
                                }
                            >
                                <MessageSquareWarning className="h-4 w-4" />
                                SMS Scanner
                            </NavLink>

                            <NavLink
                                to="/scan-screenshot"
                                className={({ isActive }) =>
                                    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                        ? 'bg-cyber-accent/10 text-cyber-accent'
                                        : 'text-cyber-text hover:bg-cyber-cardHover hover:text-cyber-accent'
                                    }`
                                }
                            >
                                <Image className="h-4 w-4" />
                                Screenshot Scan
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
