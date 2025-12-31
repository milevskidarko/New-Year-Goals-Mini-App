import React from "react";

interface GoalFormProps {
    goals: string[];
    role: string;
    onGoalsChange: (goals: string[]) => void;
    onRoleChange: (role: string) => void;
}

const roles = [
    "Developer",
    "Designer",
    "Manager",
    "Marketer",
    "Student",
    "Other"
];

const GoalForm: React.FC<GoalFormProps> = ({ goals, role, onGoalsChange, onRoleChange }) => {
    const handleGoalChange = (index: number, value: string) => {
        const updatedGoals = [...goals];
        updatedGoals[index] = value;
        onGoalsChange(updatedGoals);
    };

    return (
        <form className="flex flex-col gap-4 w-full">
            {[0, 1, 2].map((i) => (
                <input
                    key={i}
                    type="text"
                    required={i === 0}
                    placeholder={`Goal ${i + 1}${i === 0 ? ' (required)' : ''}`}
                    value={goals[i] || ""}
                    onChange={e => handleGoalChange(i, e.target.value)}
                    className="rounded border px-3 py-2 text-base text-zinc-800 dark:text-zinc-100 bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
            ))}
            <select
                value={role}
                onChange={e => onRoleChange(e.target.value)}
                className="rounded border px-3 py-2 text-base text-zinc-800 dark:text-zinc-100 bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
                <option value="" disabled>Select your role</option>
                {roles.map(r => (
                    <option key={r} value={r}>{r}</option>
                ))}
            </select>
        </form>
    );
};

export default GoalForm;
