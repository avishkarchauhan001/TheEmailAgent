import React, { useState } from 'react';
import { X, Calendar, User, Tag, ListTodo, PenTool, Save, Loader2 } from 'lucide-react';
import { generateDraft } from '../services/api';

const EmailDetailModal = ({ email, onClose }) => {
    const [draft, setDraft] = useState(null);
    const [loadingDraft, setLoadingDraft] = useState(false);

    const handleDraftReply = async () => {
        setLoadingDraft(true);
        try {
            const result = await generateDraft(email.id, "Draft a polite reply.");
            setDraft(result);
        } catch (error) {
            console.error("Failed to draft", error);
        } finally {
            setLoadingDraft(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-card w-full max-w-2xl max-h-[90vh] rounded-lg shadow-lg flex flex-col border border-border animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center p-4 border-b border-border">
                    <h2 className="text-xl font-bold truncate pr-4">{email.subject}</h2>
                    <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="flex justify-between items-start text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{email.sender}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(email.timestamp).toLocaleString()}</span>
                        </div>
                    </div>

                    {email.category && (
                        <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-primary" />
                            <span className="bg-secondary px-2 py-1 rounded-full text-xs font-medium text-secondary-foreground">
                                {email.category}
                            </span>
                        </div>
                    )}

                    <div className="prose prose-sm dark:prose-invert max-w-none bg-muted/30 p-4 rounded-md border border-border/50">
                        <p className="whitespace-pre-wrap">{email.body}</p>
                    </div>

                    {email.action_items && email.action_items.length > 0 && (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-md">
                            <h3 className="text-sm font-semibold flex items-center gap-2 text-yellow-600 dark:text-yellow-400 mb-2">
                                <ListTodo className="w-4 h-4" />
                                Action Items
                            </h3>
                            <ul className="list-disc list-inside text-sm space-y-1 text-foreground/80">
                                {email.action_items.map((item, idx) => (
                                    <li key={idx}>
                                        <span className="font-medium">{item.task}</span>
                                        {item.deadline && <span className="text-muted-foreground ml-2">(by {item.deadline})</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {draft && (
                        <div className="border border-primary/20 rounded-md overflow-hidden bg-card">
                            <div className="bg-primary/10 p-2 px-4 flex justify-between items-center border-b border-primary/10">
                                <span className="text-sm font-semibold text-primary flex items-center gap-2">
                                    <PenTool className="w-4 h-4" />
                                    Draft Reply
                                </span>
                            </div>
                            <div className="p-4 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground uppercase font-bold">Subject</label>
                                    <input
                                        value={draft.subject}
                                        onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                                        className="w-full bg-transparent border-b border-border p-1 font-medium focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground uppercase font-bold">Body</label>
                                    <textarea
                                        value={draft.body}
                                        onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                                        className="w-full h-48 bg-transparent resize-none focus:outline-none text-sm p-2 border border-border rounded-md focus:border-primary transition-colors"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-border flex justify-end gap-2 bg-muted/10">
                    {!draft ? (
                        <button
                            onClick={handleDraftReply}
                            disabled={loadingDraft}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                            {loadingDraft ? <Loader2 className="w-4 h-4 animate-spin" /> : <PenTool className="w-4 h-4" />}
                            Generate Draft
                        </button>
                    ) : (
                        <button
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                            onClick={() => alert("Draft saved! (Mock)")}
                        >
                            <Save className="w-4 h-4" />
                            Save Draft
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EmailDetailModal;
