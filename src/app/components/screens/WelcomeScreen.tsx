import { useState } from "react";
import { motion } from "motion/react";
import { BuddyMascot } from "../BuddyMascot";
import { ArrowRight, Star, Heart, Zap } from "lucide-react";

const floatingItems = [
  { emoji: "🩸", x: "8%", y: "15%", delay: 0 },
  { emoji: "⭐", x: "88%", y: "12%", delay: 0.3 },
  { emoji: "💉", x: "5%", y: "55%", delay: 0.6 },
  { emoji: "🔬", x: "92%", y: "45%", delay: 0.9 },
  { emoji: "❤️", x: "15%", y: "78%", delay: 1.2 },
  { emoji: "🏥", x: "80%", y: "72%", delay: 0.4 },
  { emoji: "✨", x: "50%", y: "8%", delay: 0.7 },
  { emoji: "🎯", x: "70%", y: "85%", delay: 1.0 },
  { emoji: "🌟", x: "25%", y: "40%", delay: 1.5 },
  { emoji: "💊", x: "75%", y: "30%", delay: 0.2 },
];

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [name, setName] = useState("");

  const handleStart = () => {
    if (name.trim()) onStart(name.trim());
    else onStart("Explorer");
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #fff0f0 0%, #ffecd2 50%, #fff0f0 100%)" }}>

      {/* Floating background items */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl md:text-3xl select-none pointer-events-none"
          style={{ left: item.x, top: item.y }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 + i * 0.4, delay: item.delay, ease: "easeInOut" }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Background circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #e63946, transparent)" }} />
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #118ab2, transparent)" }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #ffd166, transparent)" }} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-lg mx-auto">
        {/* Mascot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <BuddyMascot size={160} expression="excited" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-red-600 mb-2 leading-tight"
            style={{ textShadow: "0 2px 8px rgba(230,57,70,0.2)" }}>
            Welcome to<br />Blood Buddy!
          </h1>
          <p className="text-xl font-bold text-amber-500 mb-3">Learn, Play & Save Lives</p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Discover the amazing world of blood through games,<br className="hidden md:block" />
            stories, activities, and quizzes! 🎉
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-4 mb-8"
        >
          {[
            { icon: <Star size={16} />, label: "10 Levels", color: "text-yellow-500" },
            { icon: <Heart size={16} />, label: "Fun Facts", color: "text-red-500" },
            { icon: <Zap size={16} />, label: "Mini Games", color: "text-blue-500" },
          ].map((stat, i) => (
            <div key={i} className={`flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-md text-sm font-semibold ${stat.color}`}>
              {stat.icon}
              {stat.label}
            </div>
          ))}
        </motion.div>

        {/* Input + Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleStart()}
            placeholder="Enter Your Name 👤"
            className="w-full px-6 py-4 rounded-2xl border-2 border-red-200 bg-white text-center text-lg font-semibold placeholder-red-300 focus:outline-none focus:border-red-400 shadow-lg"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="w-full py-4 rounded-2xl text-white font-bold text-xl shadow-xl flex items-center justify-center gap-3 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #e63946 0%, #ff6b6b 100%)" }}
          >
            🚀 Start Learning
            <ArrowRight size={24} />
          </motion.button>
          <p className="text-xs text-gray-400">No account needed · Free for students</p>
        </motion.div>
      </div>
    </div>
  );
}
