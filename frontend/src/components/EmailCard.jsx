import React from 'react';
import { cn } from '../lib/utils';
import { Mail, Calendar, Tag } from 'lucide-react';

const EmailCard = ({ email, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "bg-card p-4 rounded-lg border border-border shadow-sm hover:shadow-md transition-all cursor-pointer",
                !email.is_read && "border-l-4 border-l-primary"
            )}
        >
            <div className="flex justify-between items-start mb-2">
                <h3 className={cn("font-semibold text-lg", !email.is_read ? "text-foreground" : "text-muted-foreground")}>
                    {email.subject}
                </h3>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(email.timestamp).toLocaleDateString()}
                </span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {email.sender}
                </span>
                {email.category && (
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {email.category}
                    </span>
                )}
            </div>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                {email.body}
            </p>
        </div>
    );
};

export default EmailCard;
