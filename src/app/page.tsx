"use client";
import React, { useEffect, useState } from "react";
import { quotes } from "@/lib/quotes";
import { saveGoalsAndRole, loadGoalsAndRole } from "@/lib/storage";
import GoalForm from "@/components/GoalForm";
import GoalCard from "@/components/GoalCard";
import DownloadButton from "@/components/DownloadButton";
import ExportGoalCard from "@/components/ExportGoalCard";
import CopyCaptionButton from "@/components/CopyCaptionButton";
import { Sparkles, Target, RefreshCw, Upload } from "lucide-react";

const Home = () => {
  const [goals, setGoals] = useState<string[]>(["", "", ""]);
  const [role, setRole] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const { goals: storedGoals, role: storedRole } = loadGoalsAndRole();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGoals(storedGoals);
    setRole(storedRole);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    saveGoalsAndRole(goals, role);
  }, [goals, role]);

  const getRandomQuote = React.useCallback(
    () => quotes[Math.floor(Math.random() * quotes.length)],
    []
  );

  const [quote, setQuote] = useState<string>(quotes[0]);
  const year = 2025;

  const handleRefreshQuote = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    setQuote(getRandomQuote());
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-blue-50 dark:from-gray-900 dark:via-black dark:to-gray-900 font-sans overflow-hidden relative">
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 dark:bg-purple-900/20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 dark:bg-blue-900/20" />
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12 lg:py-16 max-w-6xl">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-indigo-500 animate-pulse" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Vision 2025
            </h1>
            <Target className="w-8 h-8 text-purple-500 animate-bounce" />
          </div>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto mb-6">
            Design your future. Set ambitious goals, visualize your progress,
            and share your vision for an extraordinary year.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              type="button"
              onClick={handleRefreshQuote}
              disabled={isRefreshing}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              {isRefreshing ? "Refreshing..." : "Inspire Me"}
            </button>

            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Upload className="w-4 h-4" />
              <span>Auto-saves as you type</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="sticky top-8">
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-700/30 shadow-2xl shadow-indigo-100/50 dark:shadow-indigo-900/20">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Define Your Goals
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Each goal brings you closer to your vision
                    </p>
                  </div>
                </div>

                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-14 bg-gray-200/50 dark:bg-gray-800/50 rounded-lg animate-pulse"
                      />
                    ))}
                    <div className="h-14 bg-gray-200/50 dark:bg-gray-800/50 rounded-lg animate-pulse" />
                  </div>
                ) : (
                  <>
                    <GoalForm
                      goals={goals}
                      role={role}
                      onGoalsChange={setGoals}
                      onRoleChange={setRole}
                    />

                    <div className="mt-8 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Goal Progress
                        </span>
                        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                          {goals.filter((g) => g.trim()).length}/3
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                          style={{
                            width: `${(goals.filter((g) => g.trim()).length / 3) * 100
                              }%`,
                          }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-gradient-to-br from-white/90 to-blue-50/90 dark:from-gray-900/90 dark:to-gray-800/90 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/20 dark:border-gray-700/30 shadow-2xl shadow-blue-100/50 dark:shadow-blue-900/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Vision Preview
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Your goals visualized in style
                  </p>
                </div>
              </div>

              <div className="relative">
                <div
                  id="goal-card-export"
                  className="w-full flex justify-center"
                >
                  <GoalCard
                    goals={goals}
                    role={role}
                    year={year}
                    quote={quote}
                  />
                </div>

                <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
                  <div id="goal-card-export-hidden">
                    <ExportGoalCard
                      goals={goals}
                      role={role}
                      year={year}
                      quote={quote}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <div className="flex-1">
                    <DownloadButton targetId="goal-card-export-hidden" />
                  </div>
                  <div className="flex-1">
                    <CopyCaptionButton goals={goals} role={role} />
                  </div>
                </div>

                <div className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
                  <div className="flex items-start gap-3">
                    <div className="text-indigo-500 dark:text-indigo-400 mt-1">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700 dark:text-gray-300 italic">
                        “{quote}”
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        Click &quot;Inspire Me&quot; for new motivation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-gray-200/50 dark:border-gray-800/50">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Your goals are automatically saved locally • Share your vision with
            the world
          </p>
        </div>
      </main>
    </div>
  );
};

export default Home;
