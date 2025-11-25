import React, { useEffect, useState } from 'react';
import { getEmails, processInbox } from '../services/api';
import EmailCard from '../components/EmailCard';
import EmailDetailModal from '../components/EmailDetailModal';
import { Loader2, Play } from 'lucide-react';

const InboxPage = () => {
    const [emails, setEmails] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [selectedEmail, setSelectedEmail] = useState(null);

    const fetchEmails = async () => {
        try {
            const data = await getEmails();
            // Sort by timestamp desc
            const sorted = data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            setEmails(sorted);
        } catch (error) {
            console.error("Failed to fetch emails", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmails();
    }, []);

    const handleProcess = async () => {
        setProcessing(true);
        try {
            await processInbox();
            await fetchEmails();
        } catch (error) {
            console.error("Failed to process inbox", error);
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Inbox</h1>
                    <p className="text-muted-foreground">Manage your emails and tasks.</p>
                </div>
                <button
                    onClick={handleProcess}
                    disabled={processing}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                    {processing ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <Play className="w-4 h-4" />
                    )}
                    {processing ? "Processing..." : "Process Inbox"}
                </button>
            </header>

            <div className="space-y-4">
                {emails.map((email) => (
                    <EmailCard
                        key={email.id}
                        email={email}
                        onClick={() => setSelectedEmail(email)}
                    />
                ))}
            </div>

            {selectedEmail && (
                <EmailDetailModal
                    email={selectedEmail}
                    onClose={() => setSelectedEmail(null)}
                />
            )}
        </div>
    );
};

export default InboxPage;
