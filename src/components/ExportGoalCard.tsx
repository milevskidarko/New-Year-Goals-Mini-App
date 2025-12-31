import React from "react";

interface ExportGoalCardProps {
    role: string;
    goals: string[];
    year: number;
    quote: string;
}

const ExportGoalCard: React.FC<ExportGoalCardProps> = ({
    role,
    goals,
    year,
    quote,
}) => (
    <div
        style={{
            width: 600,
            height: 600,
            background: "#fff",
            color: "#000",
            borderRadius: 24,
            boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
            padding: 48,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            fontFamily: "Arial, Helvetica, sans-serif",
            boxSizing: "border-box",
        }}
    >
        <span
            style={{
                position: "absolute",
                top: 24,
                right: 32,
                padding: "8px 20px",
                borderRadius: 9999,
                background: "#e0e7ff",
                fontWeight: 700,
                fontSize: 22,
            }}
        >
            {role || "Role"}
        </span>

        <h2
            style={{
                fontWeight: 700,
                fontSize: 40,
                marginBottom: 32,
                marginTop: 48,
            }}
        >
            {year} Goals
        </h2>
        <div style={{ width: "100%", marginBottom: 32 }}>
            {goals.filter(Boolean).length === 0 ? (
                <div
                    style={{
                        color: "#888",
                        fontStyle: "italic",
                        fontSize: 20,
                        display: "flex",
                        alignItems: "center",
                    }}
                >
                    <span
                        style={{
                            display: "inline-block",
                            width: 18,
                            fontSize: 28,
                            marginRight: 8,
                        }}
                    >
                        •
                    </span>
                    Your goals will appear here
                </div>
            ) : (
                goals.filter(Boolean).map((goal, idx) => (
                    <div
                        key={idx}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            fontWeight: 700,
                            fontSize: 24,
                            marginBottom: 8,
                        }}
                    >
                        <span
                            style={{
                                display: "inline-block",
                                width: 18,
                                fontSize: 28,
                                marginRight: 8,
                            }}
                        >
                            •
                        </span>
                        {goal}
                    </div>
                ))
            )}
        </div>

        <blockquote
            style={{
                fontWeight: 700,
                fontStyle: "italic",
                textAlign: "center",
                marginTop: "auto",
                fontSize: 22,
                marginBottom: 48,
            }}
        >
            “{quote}”
        </blockquote>

        <span
            style={{
                position: "absolute",
                bottom: 32,
                right: 40,
                fontSize: 16,
                fontWeight: 700,
                userSelect: "none",
                pointerEvents: "none",
            }}
        >
            newyeargoals.app
        </span>
    </div>
);

export default ExportGoalCard;
