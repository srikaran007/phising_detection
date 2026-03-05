import React from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react';

const ResultCard = ({ result, extractedText }) => {
    if (!result) return null;

    const isSafe = result.includes('Safe') || result.includes('Legitimate');
    const isSuspicious = result.includes('Suspicious'); // Depending on extending labels later

    let riskLevel = 'red';
    let Icon = ShieldAlert;
    let title = 'Phishing / Scam Detected';
    let bgColor = 'bg-cyber-danger/10';
    let borderColor = 'border-cyber-danger';
    let textColor = 'text-cyber-danger';

    if (isSafe) {
        riskLevel = 'green';
        Icon = ShieldCheck;
        title = 'Safe';
        bgColor = 'bg-cyber-safe/10';
        borderColor = 'border-cyber-safe';
        textColor = 'text-cyber-safe';
    } else if (isSuspicious) {
        riskLevel = 'yellow';
        Icon = AlertTriangle;
        title = 'Suspicious';
        bgColor = 'bg-cyber-warn/10';
        borderColor = 'border-cyber-warn';
        textColor = 'text-cyber-warn';
    }

    return (
        <div className={`mt-8 p-6 rounded-xl border-2 ${bgColor} ${borderColor} backdrop-blur-md animate-fade-in`}>
            <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-full ${bgColor}`}>
                    <Icon className={`h-8 w-8 ${textColor}`} />
                </div>
                <div>
                    <h3 className={`text-xl font-bold ${textColor}`}>{title}</h3>
                    <p className="text-cyber-text/80">{result}</p>
                </div>
            </div>

            {extractedText && (
                <div className="mt-4 pt-4 border-t border-cyber-muted/20">
                    <h4 className="text-sm font-semibold text-cyber-muted mb-2">Extracted Text Content:</h4>
                    <p className="text-sm text-cyber-text/90 bg-cyber-darker p-3 rounded-lg whitespace-pre-wrap">
                        {extractedText}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ResultCard;
