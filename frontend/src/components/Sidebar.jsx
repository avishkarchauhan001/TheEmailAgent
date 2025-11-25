import React from 'react';
import { NavLink } from 'react-router-dom';
import { Inbox, Brain, Bot } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = () => {
    const navItems = [
        { icon: Inbox, label: 'Inbox', path: '/' },
        { icon: Bot, label: 'Agent', path: '/agent' },
        { icon: Brain, label: 'Brain', path: '/brain' },
    ];

    return (
        <div className="w-64 h-screen bg-card border-r border-border flex flex-col p-4">
            <h1 className="text-2xl font-bold mb-8 text-primary px-4">OceanAI</h1>
            <nav className="space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
