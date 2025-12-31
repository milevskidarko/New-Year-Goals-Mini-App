export const saveGoalsAndRole = (goals: string[], role: string) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("goals", JSON.stringify(goals));
  localStorage.setItem("role", role);
};

export const loadGoalsAndRole = () => {
  if (typeof window === "undefined") return { goals: ["", "", ""], role: "" };
  const goals = JSON.parse(localStorage.getItem("goals") || '["", "", ""]');
  const role = localStorage.getItem("role") || "";
  return { goals, role };
};
