import React, { useEffect, useState } from 'react';
import { getPrompts, updatePrompt } from '../services/api';
import { Loader2, Save, Edit2 } from 'lucide-react';
import { cn } from '../lib/utils';

const PromptBrainPage = () => {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingKey, setEditingKey] = useState(null);
    const [editValue, setEditValue] = useState("");

    useEffect(() => {
        fetchPrompts();
    }, []);

    const fetchPrompts = async () => {
        try {
            const data = await getPrompts();
            setPrompts(data);
        } catch (error) {
            console.error("Failed to fetch prompts", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (prompt) => {
        setEditingKey(prompt.key);
        setEditValue(prompt.template);
    };

    const handleSave = async (key) => {
        try {
            await updatePrompt(key, editValue);
            setEditingKey(null);
            fetchPrompts(); // Refresh
        } catch (error) {
            console.error("Failed to update prompt", error);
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
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">Prompt Brain</h1>
                <p className="text-muted-foreground">Configure the agent's behavior.</p>
            </header>

            <div className="grid gap-6">
                {prompts.map((prompt) => (
                    <div key={prompt.key} className="bg-card p-6 rounded-lg border border-border shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-semibold capitalize">{prompt.key.replace('_', ' ')}</h3>
                                <p className="text-sm text-muted-foreground">{prompt.description}</p>
                            </div>
                            {editingKey === prompt.key ? (
                                <button
                                    onClick={() => handleSave(prompt.key)}
                                    className="p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                                >
                                    <Save className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    onClick={() => handleEdit(prompt)}
                                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {editingKey === prompt.key ? (
                            <textarea
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-full h-32 p-3 rounded-md border border-input bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        ) : (
                            <div className="bg-muted/50 p-4 rounded-md border border-border">
                                <pre className="text-sm font-mono whitespace-pre-wrap text-foreground/80">
                                    {prompt.template}
                                </pre>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PromptBrainPage;
