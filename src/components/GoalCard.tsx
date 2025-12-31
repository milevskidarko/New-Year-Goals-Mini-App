import React from "react";

interface GoalCardProps {
    role: string;
    goals: string[];
    year: number;
    quote: string;
}

const GoalCard: React.FC<GoalCardProps> = ({ role, goals, year, quote }) => (
    <div
        className="w-[350px] h-[350px] md:w-[450px] md:h-[450px] lg:w-[540px] lg:h-[540px] xl:w-[600px] xl:h-[600px] max-w-full mx-auto rounded-2xl shadow-lg p-8 flex flex-col items-center min-h-[340px] relative animate-fadein"
        style={{
            aspectRatio: '1 / 1',
            maxWidth: 600,
            maxHeight: 600,
            background: '#fff',
            color: '#171717',
            border: '1px solid #e5e7eb',
        }}
    >
        <span
            className="absolute top-4 right-4 px-3 py-1 rounded-full"
            style={{
                background: '#e0e7ff',
                color: '#3730a3',
                fontWeight: 600,
                fontSize: 14,
                opacity: 1,
            }}
        >
            {role || "Role"}
        </span>
        <h2
            style={{ color: '#222', fontWeight: 700, fontSize: 36, marginBottom: 8 }}
        >
            {year} Goals
        </h2>
        <ul
            style={{ color: '#222', fontSize: 24, marginBottom: 16, width: '100%', listStyle: 'disc inside' }}
        >
            {goals.filter(Boolean).length === 0 ? (
                <li style={{ color: '#888', fontStyle: 'italic', fontSize: 20 }}>Your goals will appear here</li>
            ) : (
                goals.filter(Boolean).map((goal, idx) => (
                    <li key={idx} style={{ fontWeight: 400, marginBottom: 4 }}>{goal}</li>
                ))
            )}
        </ul>
        <blockquote
            style={{ color: '#3730a3', fontWeight: 500, fontStyle: 'italic', textAlign: 'center', marginTop: 'auto', fontSize: 20 }}
        >
            “{quote}”
        </blockquote>

    </div>
);

export default GoalCard;
