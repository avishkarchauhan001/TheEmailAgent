import React, { useState, useEffect, useRef } from 'react';
import { getEmails, chatAgent } from '../services/api';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const AgentPage = () => {
    const [emails, setEmails] = useState([]);
    const [selectedEmailId, setSelectedEmailId] = useState("");
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am your Email Productivity Agent. How can I help you today?' }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        const fetchEmails = async () => {
            try {
                const data = await getEmails();
                setEmails(data);
            } catch (error) {
                console.error("Failed to fetch emails", error);
            }
        };
        fetchEmails();
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const response = await chatAgent(input, selectedEmailId ? parseInt(selectedEmailId) : null);
            const botMessage = { role: 'assistant', content: response.response };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error. Please check if the backend is running and the API key is set." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
            <header className="mb-4 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Email Agent</h1>
                    <p className="text-muted-foreground">Chat with your inbox.</p>
                </div>
                <select
                    className="p-2 rounded-md border border-input bg-background max-w-xs truncate"
                    value={selectedEmailId}
                    onChange={(e) => setSelectedEmailId(e.target.value)}
                >
                    <option value="">General Inbox</option>
                    {emails.map(email => (
                        <option key={email.id} value={email.id}>
                            {email.subject.substring(0, 30)}... ({email.sender})
                        </option>
                    ))}
                </select>
            </header>

            <div className="flex-1 bg-card rounded-lg border border-border shadow-sm flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                    {messages.map((msg, idx) => (
                        <div key={idx} className={cn("flex gap-3", msg.role === 'user' ? "justify-end" : "justify-start")}>
                            {msg.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Bot className="w-5 h-5 text-primary" />
                                </div>
                            )}
                            <div className={cn(
                                "max-w-[80%] p-3 rounded-lg",
                                msg.role === 'user'
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-muted text-foreground rounded-tl-none"
                            )}>
                                <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                            </div>
                            {msg.role === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                                    <User className="w-5 h-5 text-secondary-foreground" />
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div className="flex gap-3 justify-start">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <Bot className="w-5 h-5 text-primary" />
                            </div>
                            <div className="bg-muted p-3 rounded-lg rounded-tl-none">
                                <Loader2 className="w-4 h-4 animate-spin" />
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-border bg-muted/20">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about your emails..."
                            className="flex-1 p-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            disabled={loading}
                        />
                        <button
                            onClick={handleSend}
                            disabled={loading || !input.trim()}
                            className="p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentPage;
