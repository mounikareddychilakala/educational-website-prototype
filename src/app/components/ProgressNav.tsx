import { motion } from "motion/react";
import { CheckCircle, Circle } from "lucide-react";

const steps = [
  { id: 0, label: "Welcome", short: "👋" },
  { id: 1, label: "Intro", short: "🩸" },
  { id: 2, label: "Components", short: "🔬" },
  { id: 3, label: "Functions", short: "⚡" },
  { id: 4, label: "Circulation", short: "💓" },
  { id: 5, label: "Blood Groups", short: "🅰️" },
  { id: 6, label: "Game", short: "🎮" },
  { id: 7, label: "Donation", short: "🦸" },
  { id: 8, label: "Emergency", short: "🚨" },
  { id: 9, label: "Quiz", short: "🧠" },
  { id: 10, label: "Certificate", short: "🏆" },
];

interface ProgressNavProps {
  currentStep: number;
  onNavigate: (step: number) => void;
}

export function ProgressNav({ currentStep, onNavigate }: ProgressNavProps) {
  const progress = Math.round((currentStep / (steps.length - 1)) * 100);

  return (
    <div className="bg-white border-b border-red-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-2">
        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <div className="flex-1 bg-red-100 rounded-full h-2">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-red-500 to-red-400"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-xs font-semibold text-red-600 whitespace-nowrap">{progress}% done</span>
          <span className="text-sm">{steps[currentStep].short}</span>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {steps.map((step, idx) => {
            const done = idx < currentStep;
            const active = idx === currentStep;
            return (
              <button
                key={step.id}
                onClick={() => onNavigate(step.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-red-500 text-white shadow-md"
                    : done
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                }`}
              >
                {done ? (
                  <CheckCircle size={12} className="text-green-500" />
                ) : (
                  <span className="text-xs">{step.short}</span>
                )}
                <span className="hidden lg:inline">{step.label}</span>
              </button>
            );
          })}
          <div className="ml-auto flex items-center gap-2">
            <div className="w-24 bg-red-100 rounded-full h-2">
              <motion.div
                className="h-2 rounded-full bg-gradient-to-r from-red-500 to-yellow-400"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-xs font-bold text-red-600">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
