import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Trophy, Clock, Star } from "lucide-react";

const rounds = [
  {
    patient: { type: "A+", label: "Patient needs A+" },
    bags: ["A+", "B+", "O+", "AB-"],
    correct: ["A+", "O+"],
  },
  {
    patient: { type: "O-", label: "Patient needs O-" },
    bags: ["O-", "A-", "B+", "O+"],
    correct: ["O-"],
  },
  {
    patient: { type: "AB+", label: "Patient needs AB+" },
    bags: ["AB+", "O+", "A+", "B-"],
    correct: ["AB+", "O+", "A+"],
  },
  {
    patient: { type: "B-", label: "Patient needs B-" },
    bags: ["B-", "O-", "A+", "B+"],
    correct: ["B-", "O-"],
  },
];

interface GameScreenProps {
  onNext: () => void;
}

export function GameScreen({ onNext }: GameScreenProps) {
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameOver, setGameOver] = useState(false);

  const currentRound = rounds[round];

  useEffect(() => {
    if (result || gameOver) return;
    const t = setInterval(() => {
      setTimeLeft((p) => {
        if (p <= 1) {
          clearInterval(t);
          setResult("wrong");
          return 0;
        }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [round, result, gameOver]);

  const toggleBag = (type: string) => {
    if (result) return;
    setSelected((prev) =>
      prev.includes(type) ? prev.filter((s) => s !== type) : [...prev, type]
    );
  };

  const checkAnswer = () => {
    const correct = currentRound.correct;
    const isCorrect =
      selected.length === correct.length &&
      correct.every((c) => selected.includes(c));
    setResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore((s) => s + timeLeft * 10);
  };

  const nextRound = () => {
    if (round + 1 >= rounds.length) {
      setGameOver(true);
    } else {
      setRound((r) => r + 1);
      setSelected([]);
      setResult(null);
      setTimeLeft(20);
    }
  };

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #fff0f0, #ffecd2)" }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center px-6 max-w-md"
        >
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-4xl font-black text-red-600 mb-2">Game Complete!</h1>
          <p className="text-gray-600 mb-4">You finished all {rounds.length} rounds!</p>
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
            <div className="text-5xl font-black text-yellow-500 mb-1">{score}</div>
            <p className="text-gray-500">Total Points Earned</p>
            <div className="flex justify-center gap-2 mt-3">
              {[...Array(Math.min(5, Math.ceil(score / 200)))].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400" fill="currentColor" />
              ))}
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="px-10 py-4 rounded-2xl text-white font-bold text-lg shadow-xl inline-flex items-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
          >
            Continue to Donation <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #f0f8ff 0%, #fff0f0 100%)" }}>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-3">
            Chapter 6 · Blood Compatibility Game
          </div>
          <h1 className="text-4xl font-black text-gray-800 mb-2">Can You Match the Blood Groups? 🎮</h1>
          <p className="text-gray-500">Select all compatible blood bags for the patient!</p>
        </motion.div>

        {/* HUD */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <Trophy size={20} className="text-yellow-500 mx-auto mb-1" />
            <div className="text-2xl font-black text-yellow-500">{score}</div>
            <p className="text-xs text-gray-500">Points</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <div className="text-2xl font-black text-blue-500">Round {round + 1}/{rounds.length}</div>
            <div className="w-full bg-gray-100 rounded-full h-2 mt-1">
              <div className="bg-blue-400 rounded-full h-2 transition-all" style={{ width: `${((round + 1) / rounds.length) * 100}%` }} />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-4 text-center">
            <Clock size={20} className={`mx-auto mb-1 ${timeLeft <= 5 ? "text-red-500" : "text-green-500"}`} />
            <motion.div
              className={`text-2xl font-black ${timeLeft <= 5 ? "text-red-500" : "text-green-500"}`}
              animate={timeLeft <= 5 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              {timeLeft}s
            </motion.div>
            <p className="text-xs text-gray-500">Time Left</p>
          </div>
        </div>

        {/* Patient card */}
        <motion.div
          key={round}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-3xl shadow-xl p-7 text-white text-center mb-8"
        >
          <div className="text-4xl mb-2">🏥</div>
          <h2 className="text-2xl font-black mb-1">{currentRound.patient.label}</h2>
          <p className="text-blue-100 text-sm">Select ALL compatible blood bags below</p>
          <div className="mt-3 inline-block bg-white/20 rounded-xl px-4 py-1 text-sm font-semibold">
            {currentRound.correct.length} compatible bag{currentRound.correct.length > 1 ? "s" : ""} available
          </div>
        </motion.div>

        {/* Blood bags */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {currentRound.bags.map((bag, i) => {
            const isSelected = selected.includes(bag);
            const isCorrect = result === "correct" || (result === "wrong" && currentRound.correct.includes(bag));
            const isWrong = result === "wrong" && isSelected && !currentRound.correct.includes(bag);

            return (
              <motion.button
                key={bag}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1, y: 0,
                  x: isWrong ? [0, -8, 8, -8, 0] : 0,
                }}
                transition={{ delay: i * 0.1 }}
                whileHover={!result ? { scale: 1.06, y: -4 } : {}}
                whileTap={!result ? { scale: 0.95 } : {}}
                onClick={() => toggleBag(bag)}
                className={`rounded-3xl p-5 text-center transition-all cursor-pointer border-2 shadow-lg ${
                  isCorrect ? "bg-green-100 border-green-400 shadow-green-200" :
                  isWrong ? "bg-red-100 border-red-400" :
                  isSelected ? "bg-yellow-100 border-yellow-400 shadow-yellow-200" :
                  "bg-white border-gray-200 hover:border-red-300"
                }`}
              >
                {/* Blood bag SVG */}
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 60 80" width="50" height="65">
                    <rect x="20" y="5" width="20" height="8" rx="3" fill="#9ca3af"/>
                    <rect x="28" y="13" width="4" height="6" fill="#9ca3af"/>
                    <path d="M10 22 L50 22 L52 65 Q52 72 45 72 L15 72 Q8 72 8 65 Z"
                      fill={isCorrect ? "#86efac" : isWrong ? "#fca5a5" : isSelected ? "#fde68a" :
                        bag.startsWith("A") ? "#fca5a5" : bag.startsWith("B") ? "#93c5fd" :
                        bag === "O+" || bag === "O-" ? "#fdba74" : "#c4b5fd"}
                      stroke={isSelected ? "#f59e0b" : "#e5e7eb"} strokeWidth="2"
                    />
                    <text x="30" y="52" textAnchor="middle" fontSize="14" fontWeight="bold" fill={isSelected ? "#92400e" : "#374151"}>{bag}</text>
                    {isCorrect && <text x="30" y="66" textAnchor="middle" fontSize="10">✅</text>}
                    {isWrong && <text x="30" y="66" textAnchor="middle" fontSize="10">❌</text>}
                  </svg>
                </div>
                <p className="text-sm font-bold text-gray-700">{bag}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Action */}
        <div className="text-center">
          {!result ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={checkAnswer}
              disabled={selected.length === 0}
              className="px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-xl cursor-pointer disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, #118ab2, #06d6a0)" }}
            >
              Submit Answer ✓
            </motion.button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4"
              >
                {result === "correct" ? (
                  <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="text-3xl">🎉</span>
                    <div className="text-left">
                      <p className="font-black text-green-700">Correct! +{timeLeft * 10} points!</p>
                      <p className="text-sm text-green-600">Great job matching compatible blood groups!</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="text-3xl">💪</span>
                    <div className="text-left">
                      <p className="font-black text-red-700">Not quite right!</p>
                      <p className="text-sm text-red-600">Correct: {currentRound.correct.join(", ")} — highlighted in green</p>
                    </div>
                  </div>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={nextRound}
                  className="px-8 py-3 rounded-2xl text-white font-bold shadow-lg cursor-pointer"
                  style={{ background: "linear-gradient(135deg, #e63946, #ff6b6b)" }}
                >
                  {round + 1 >= rounds.length ? "See Final Score 🏆" : "Next Round →"}
                </motion.button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
