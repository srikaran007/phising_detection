import React, { useState } from 'react';
import axios from 'axios';
import { Search, Loader2 } from 'lucide-react';
import ResultCard from '../components/ResultCard';

const UrlScanner = () => {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScan = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post('http://localhost:8000/api/check-url/', { url });
            setResult(response.data.result);
        } catch (err) {
            setError('Failed to scan URL. Please try again or check backend server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-cyber-text tracking-tight sm:text-5xl">
                    <span className="text-cyber-accent">URL</span> Threat Scanner
                </h1>
                <p className="mt-4 text-lg text-cyber-muted">
                    Detect phishing attempts and malicious domains instantly.
                </p>
            </div>

            <div className="cyber-card">
                <form onSubmit={handleScan} className="space-y-6">
                    <div>
                        <label htmlFor="url" className="block text-sm font-medium text-cyber-text/80 mb-2">
                            Enter target URL
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-cyber-muted" />
                            </div>
                            <input
                                type="url"
                                name="url"
                                id="url"
                                className="cyber-input pl-10"
                                placeholder="https://example.com"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !url}
                        className="w-full cyber-button cyber-button-primary"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin h-5 w-5" />
                                Scanning AI Models...
                            </>
                        ) : (
                            'Analyze Link Risk'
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

export default UrlScanner;
