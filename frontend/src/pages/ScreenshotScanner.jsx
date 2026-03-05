import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Upload, Image as ImageIcon, Loader2, X } from 'lucide-react';
import ResultCard from '../components/ResultCard';

const ScreenshotScanner = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [extractedText, setExtractedText] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected && selected.type.startsWith('image/')) {
            setFile(selected);
            setPreview(URL.createObjectURL(selected));
            setResult(null);
            setExtractedText(null);
            setError(null);
        } else {
            setError('Please select a valid image file.');
        }
    };

    const clearSelection = () => {
        setFile(null);
        setPreview(null);
        setResult(null);
        setExtractedText(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleScan = async (e) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setError(null);
        setResult(null);
        setExtractedText(null);

        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await axios.post('http://localhost:8000/api/scan-screenshot/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setResult(response.data.result);
            setExtractedText(response.data.extracted_text);
        } catch (err) {
            setError('Failed to scan screenshot. Please try again or check backend server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-cyber-text tracking-tight sm:text-5xl">
                    <span className="text-cyber-accent">Visual</span> Threat Detection
                </h1>
                <p className="mt-4 text-lg text-cyber-muted">
                    Upload screenshots to extract text via OCR and analyze for scams.
                </p>
            </div>

            <div className="cyber-card">
                <form onSubmit={handleScan} className="space-y-6">

                    {/* File Upload Area */}
                    {!preview ? (
                        <div
                            className="border-2 border-dashed border-cyber-muted/30 rounded-xl p-8 hover:border-cyber-accent/50 transition-colors cursor-pointer group"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <div className="flex flex-col items-center justify-center text-center">
                                <Upload className="h-12 w-12 text-cyber-muted group-hover:text-cyber-accent mb-4 transition-colors" />
                                <p className="text-lg font-medium text-cyber-text">
                                    Click to drop an image
                                </p>
                                <p className="text-sm text-cyber-muted mt-2">
                                    PNG, JPG, JPEG up to 10MB
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="relative rounded-xl overflow-hidden bg-cyber-darker border border-cyber-muted/20">
                            <button
                                type="button"
                                onClick={clearSelection}
                                className="absolute top-2 right-2 p-2 bg-cyber-dark/80 hover:bg-cyber-danger/80 text-white rounded-full transition-colors z-10"
                            >
                                <X className="h-5 w-5" />
                            </button>
                            <img
                                src={preview}
                                alt="Upload preview"
                                className="w-full max-h-96 object-contain"
                            />
                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    <button
                        type="submit"
                        disabled={loading || !file}
                        className="w-full cyber-button cyber-button-primary"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin h-5 w-5" />
                                Extracting & Analyzing...
                            </>
                        ) : (
                            <>
                                <ImageIcon className="h-5 w-5" />
                                Scan Screenshot
                            </>
                        )}
                    </button>
                </form>

                {error && (
                    <div className="mt-6 p-4 rounded-lg bg-cyber-danger/10 border border-cyber-danger text-cyber-danger text-center">
                        {error}
                    </div>
                )}

                {result && <ResultCard result={result} extractedText={extractedText} />}
            </div>
        </div>
    );
};

export default ScreenshotScanner;
