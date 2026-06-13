import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Clock, Trophy, Zap } from "lucide-react";

const questions = [
  {
    q: "Which blood component carries oxygen throughout the body?",
    options: ["White Blood Cells", "Platelets", "Red Blood Cells", "Plasma"],
    answer: 2,
    explanation: "Red blood cells contain hemoglobin which binds to oxygen and carries it to all tissues.",
  },
  {
    q: "Which blood group is called the 'Universal Donor'?",
    options: ["AB+", "O-", "A+", "B-"],
    answer: 1,
    explanation: "O- has no A, B, or Rh antigens, so it can be given to patients of any blood type!",
  },
  {
    q: "What do platelets do?",
    options: ["Carry oxygen", "Fight bacteria", "Stop bleeding", "Digest food"],
    answer: 2,
    explanation: "Platelets clump together at wound sites to form clots and stop bleeding.",
  },
  {
    q: "What percentage of blood is made up of plasma?",
    options: ["25%", "44%", "55%", "70%"],
    answer: 2,
    explanation: "Plasma makes up about 55% of blood volume and is mostly water.",
  },
  {
    q: "Which blood group is the 'Universal Recipient'?",
    options: ["O+", "AB+", "B-", "A-"],
    answer: 1,
    explanation: "AB+ can receive blood from any blood group, making it the universal recipient.",
  },
  {
    q: "How long do red blood cells live in the body?",
    options: ["7 days", "30 days", "90 days", "120 days"],
    answer: 3,
    explanation: "Red blood cells live about 120 days before being recycled by the spleen and liver.",
  },
  {
    q: "Which organ pumps blood throughout the body?",
    options: ["Liver", "Kidney", "Lungs", "Heart"],
    answer: 3,
    explanation: "The heart beats about 100,000 times per day to keep blood circulating!",
  },
  {
    q: "What gives blood its red color?",
    options: ["Iron in platelets", "Hemoglobin in RBCs", "Plasma proteins", "White cells"],
    answer: 1,
    explanation: "Hemoglobin contains iron and turns bright red when it binds to oxygen.",
  },
  {
    q: "Which blood component fights infections and diseases?",
    options: ["Red Blood Cells", "Platelets", "White Blood Cells", "Plasma"],
    answer: 2,
    explanation: "White blood cells (leukocytes) are the immune system's frontline defenders.",
  },
  {
    q: "Approximately how many liters of blood does an adult have?",
    options: ["2 liters", "3 liters", "5 liters", "8 liters"],
    answer: 2,
    explanation: "An average adult has about 5 liters of blood — that's about 7-8% of body weight!",
  },
];

interface QuizScreenProps {
  onFinish: (score: number) => void;
}

export function QuizScreen({ onFinish }: QuizScreenProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(20);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (showResult) return;
    setTimeLeft(20);
  }, [current]);

  useEffect(() => {
    if (showResult || selected !== null) return;
    const t = setInterval(() => {
      setTimeLeft((p) => {
        if (p <= 1) {
          clearInterval(t);
          handleSelect(-1);
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [current, selected, showResult]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === questions[current].answer;
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
    if (correct) {
      setStreak((s) => s + 1);
      setScore((s) => s + timeLeft * 10 + (streak >= 2 ? 50 : 0));
    } else {
      setStreak(0);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (current + 1 >= questions.length) {
      setShowResult(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const correctCount = answers.filter((a, i) => a === questions[i].answer).length;

  if (showResult) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center px-6"
        style={{ background: "linear-gradient(135deg, #fff0f0, #ffecd2)" }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="text-7xl mb-4">
            {pct >= 80 ? "🏆" : pct >= 60 ? "🌟" : "📚"}
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Quiz Complete!</h1>
          <p className="text-gray-500 mb-6">You scored {correctCount} out of {questions.length}</p>
          <div className="bg-white rounded-3xl shadow-xl p-7 mb-6">
            <div className="text-6xl font-black mb-2"
              style={{ color: pct >= 80 ? "#16a34a" : pct >= 60 ? "#f59e0b" : "#e63946" }}>
              {pct}%
            </div>
            <div className="w-full bg-gray-100 rounded-full h-4 mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-4 rounded-full"
                style={{ background: pct >= 80 ? "linear-gradient(90deg,#16a34a,#4ade80)" : pct >= 60 ? "linear-gradient(90deg,#f59e0b,#fde68a)" : "linear-gradient(90deg,#e63946,#ff6b6b)" }}
              />
            </div>
            <p className="text-gray-600 font-semibold">
              {pct >= 80 ? "Outstanding! You're a Blood Champion! 🩸" : pct >= 60 ? "Great job! You're a Blood Explorer! ⭐" : "Keep learning! You're a Blood Learner! 📚"}
            </p>
            <div className="mt-3 text-sm text-gray-500">Total Points: <strong className="text-yellow-500">{score}</strong></div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFinish(score)}
            className="w-full py-4 rounded-2xl text-white font-bold text-lg shadow-xl cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            🏅 Claim Your Certificate!
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const q = questions[current];
  const timerPct = (timeLeft / 20) * 100;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #f0f8ff 0%, #fff8f8 100%)" }}>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="inline-block bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 9 · Quiz Challenge
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Test Your Knowledge! 🧠</h1>
        </motion.div>

        {/* HUD */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <div className="col-span-2 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
            <Trophy size={18} className="text-yellow-500" />
            <div>
              <div className="font-black text-yellow-500 text-lg">{score}</div>
              <div className="text-xs text-gray-400">pts</div>
            </div>
            {streak >= 2 && (
              <div className="ml-auto bg-orange-100 text-orange-600 rounded-full px-2 py-0.5 text-xs font-bold">
                🔥 {streak}x streak!
              </div>
            )}
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-3 flex items-center justify-center gap-1">
            <Zap size={16} className="text-green-500" />
            <span className="font-black text-green-500">{correctCount}</span>
            <span className="text-xs text-gray-400">correct</span>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-3 flex items-center justify-center gap-1">
            <Clock size={16} className={timeLeft <= 5 ? "text-red-500" : "text-blue-500"} />
            <motion.span
              className={`font-black text-lg ${timeLeft <= 5 ? "text-red-500" : "text-blue-500"}`}
              animate={timeLeft <= 5 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >{timeLeft}s</motion.span>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-sm font-bold text-gray-500 whitespace-nowrap">Q {current + 1}/{questions.length}</span>
          <div className="flex-1 bg-gray-100 rounded-full h-3 relative overflow-hidden">
            <motion.div
              className="h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
              animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="w-20 bg-gray-100 rounded-full h-2 overflow-hidden">
            <motion.div
              className={`h-2 rounded-full ${timeLeft <= 5 ? "bg-red-400" : "bg-green-400"}`}
              animate={{ width: `${timerPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-6"
          >
            <p className="text-xl font-bold text-gray-800 mb-6 leading-relaxed">{q.q}</p>

            <div className="grid sm:grid-cols-2 gap-3">
              {q.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = i === q.answer;
                const showColors = selected !== null;
                return (
                  <motion.button
                    key={i}
                    whileHover={!showColors ? { scale: 1.02, x: 4 } : {}}
                    whileTap={!showColors ? { scale: 0.98 } : {}}
                    onClick={() => handleSelect(i)}
                    className={`p-4 rounded-2xl border-2 text-left font-semibold transition-all cursor-pointer ${
                      showColors
                        ? isCorrect ? "bg-green-100 border-green-400 text-green-800" :
                          isSelected ? "bg-red-100 border-red-400 text-red-800" :
                          "bg-gray-50 border-gray-200 text-gray-400"
                        : "bg-gray-50 border-gray-200 text-gray-700 hover:border-purple-300 hover:bg-purple-50"
                    }`}
                  >
                    <span className="inline-block w-6 h-6 rounded-full bg-current/10 text-center text-sm mr-2">
                      {["A", "B", "C", "D"][i]}
                    </span>
                    {showColors && isCorrect ? "✅ " : showColors && isSelected ? "❌ " : ""}
                    {opt}
                  </motion.button>
                );
              })}
            </div>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4"
              >
                <p className="text-sm font-bold text-blue-700 mb-1">💡 Explanation:</p>
                <p className="text-sm text-blue-600">{q.explanation}</p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {selected !== null && (
          <div className="text-center">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextQuestion}
              className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl cursor-pointer"
              style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
            >
              {current + 1 >= questions.length ? "See Results 🏆" : "Next Question →"}
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
