import React, { useState } from 'react';
import axios from 'axios';
import { MessageSquareWarning, Loader2 } from 'lucide-react';
import ResultCard from '../components/ResultCard';

const SmsScanner = () => {
    const [sms, setSms] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScan = async (e) => {
        e.preventDefault();
        if (!sms) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post('http://localhost:8000/api/check-sms/', { sms });
            setResult(response.data.result);
        } catch (err) {
            setError('Failed to scan SMS. Please try again or check backend server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-cyber-text tracking-tight sm:text-5xl">
                    <span className="text-cyber-accent">SMS</span> Fraud Scanner
                </h1>
                <p className="mt-4 text-lg text-cyber-muted">
                    Identify spam, scams, and deceptive text messages.
                </p>
            </div>

            <div className="cyber-card">
                <form onSubmit={handleScan} className="space-y-6">
                    <div>
                        <label htmlFor="sms" className="block text-sm font-medium text-cyber-text/80 mb-2">
                            Message Content
                        </label>
                        <div className="relative">
                            <div className="absolute top-3 left-3 pointer-events-none">
                                <MessageSquareWarning className="h-5 w-5 text-cyber-muted" />
                            </div>
                            <textarea
                                name="sms"
                                id="sms"
                                rows="5"
                                className="cyber-input pl-10"
                                placeholder="Paste the suspicious message here..."
                                value={sms}
                                onChange={(e) => setSms(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !sms.trim()}
                        className="w-full cyber-button cyber-button-primary"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin h-5 w-5" />
                                Processing NLU Pipeline...
                            </>
                        ) : (
                            'Analyze Content'
                        )}
                    </button>
                </form>

                {error && (
                    <div className="mt-6 p-4 rounded-lg bg-cyber-danger/10 border border-cyber-danger text-cyber-danger text-center">
                        {error}
                    </div>
                )}

                {result && <ResultCard result={result} />}
            </div>
        </div>
    );
};

export default SmsScanner;
