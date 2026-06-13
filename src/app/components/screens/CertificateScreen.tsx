import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { BuddyMascot } from "../BuddyMascot";
// @ts-ignore
import confetti from "canvas-confetti";
import { Download, RefreshCw, Star, Award } from "lucide-react";

const badges = [
  { id: "learner", emoji: "📚", name: "Blood Learner", desc: "Completed Introduction", color: "from-blue-400 to-blue-600" },
  { id: "explorer", emoji: "🔬", name: "Blood Explorer", desc: "Explored All Components", color: "from-purple-400 to-purple-600" },
  { id: "champion", emoji: "🏆", name: "Blood Champion", desc: "Aced the Quiz", color: "from-yellow-400 to-orange-500" },
  { id: "hero", emoji: "🦸", name: "Blood Hero", desc: "Completed Full Journey", color: "from-red-400 to-red-600" },
];

interface CertificateScreenProps {
  userName: string;
  score: number;
  onRestart: () => void;
}

export function CertificateScreen({ userName, score, onRestart }: CertificateScreenProps) {
  const confettiRef = useRef(false);
  const today = new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  const pct = Math.min(100, Math.round((score / 2000) * 100));

  useEffect(() => {
    if (confettiRef.current) return;
    confettiRef.current = true;

    const fire = (opts: Record<string, unknown>) => confetti({ ...opts, particleCount: 60, spread: 80 });

    setTimeout(() => fire({ origin: { x: 0.2, y: 0.6 }, colors: ["#e63946", "#ffd166", "#118ab2"] }), 200);
    setTimeout(() => fire({ origin: { x: 0.8, y: 0.6 }, colors: ["#06d6a0", "#e63946", "#ffffff"] }), 500);
    setTimeout(() => fire({ origin: { x: 0.5, y: 0.4 }, colors: ["#ffd166", "#e63946", "#118ab2"] }), 900);
  }, []);

  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 640;
    const ctx = canvas.getContext("2d")!;

    // Background
    const grad = ctx.createLinearGradient(0, 0, 900, 640);
    grad.addColorStop(0, "#fff8f8");
    grad.addColorStop(1, "#fff0e0");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 640);

    // Border
    ctx.strokeStyle = "#e63946";
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 860, 600);
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 840, 580);

    // Title
    ctx.fillStyle = "#e63946";
    ctx.font = "bold 48px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Certificate of Achievement", 450, 120);

    ctx.fillStyle = "#118ab2";
    ctx.font = "24px Arial";
    ctx.fillText("Blood Buddy – Learn, Play & Save Lives", 450, 165);

    ctx.fillStyle = "#555";
    ctx.font = "20px Arial";
    ctx.fillText("This is to certify that", 450, 230);

    ctx.fillStyle = "#1a1a2e";
    ctx.font = "bold 44px Arial";
    ctx.fillText(userName, 450, 300);

    ctx.fillStyle = "#555";
    ctx.font = "20px Arial";
    ctx.fillText("has successfully completed the Blood Education Journey", 450, 355);
    ctx.fillText(`with a score of ${pct}% and earned the title of Blood Hero!`, 450, 390);

    ctx.fillStyle = "#e63946";
    ctx.font = "18px Arial";
    ctx.fillText(`Completion Date: ${today}`, 450, 450);

    ctx.fillStyle = "#888";
    ctx.font = "14px Arial";
    ctx.fillText("🏆 Blood Hero  🔬 Blood Explorer  📚 Blood Learner  🦸 Blood Champion", 450, 530);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.download = `BloodBuddy_Certificate_${userName}.png`;
    a.href = url;
    a.click();
  };

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #fff0f0 0%, #ffecd2 50%, #f0f8ff 100%)" }}>
      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="text-center mb-10"
        >
          <BuddyMascot size={130} expression="celebrating" className="mx-auto mb-4" />
          <h1 className="text-5xl font-black text-red-600 mb-2">Congratulations! 🎉</h1>
          <p className="text-xl text-gray-600">You've completed the Blood Buddy journey!</p>
        </motion.div>

        {/* Certificate card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl mb-8 overflow-hidden"
          style={{ border: "4px solid #e63946" }}
        >
          {/* Header strip */}
          <div className="bg-gradient-to-r from-red-500 to-red-700 py-4 px-8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <Award size={24} />
              <span className="font-black text-lg">Certificate of Achievement</span>
            </div>
            <div className="text-white/80 text-sm font-semibold">Blood Buddy</div>
          </div>

          {/* Inner border */}
          <div className="m-4 border-2 border-red-100 rounded-2xl p-8 text-center">
            <div className="text-sm text-gray-400 font-semibold uppercase tracking-widest mb-2">This certifies that</div>
            <div className="text-5xl font-black text-gray-800 mb-4 py-2 border-b-2 border-dashed border-red-200">
              {userName}
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              has successfully completed the{" "}
              <strong className="text-red-600">Blood Buddy – Learn, Play & Save Lives</strong>{" "}
              educational journey and demonstrated outstanding knowledge of human blood, its components, functions, and the importance of blood donation.
            </p>

            {/* Score */}
            <div className="flex justify-center gap-8 my-6">
              <div className="text-center">
                <div className="text-4xl font-black text-yellow-500">{pct}%</div>
                <div className="text-xs text-gray-400 font-semibold">Quiz Score</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-red-500">{score}</div>
                <div className="text-xs text-gray-400 font-semibold">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-blue-500">11</div>
                <div className="text-xs text-gray-400 font-semibold">Chapters Done</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className={i < Math.min(5, Math.ceil(pct / 20)) ? "text-yellow-400" : "text-gray-200"} fill="currentColor" />
              ))}
            </div>

            <div className="mt-4 text-sm text-gray-400">{today}</div>
          </div>

          {/* Seal */}
          <div className="pb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-xl">
              <div className="text-center">
                <div className="text-2xl">🏅</div>
                <div className="text-white text-xs font-black leading-tight">HERO</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievement badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-black text-gray-800 text-center mb-5">Achievement Badges Earned! 🏅</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.6 + i * 0.15, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.08, rotate: 3 }}
                className="text-center"
              >
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-4xl mx-auto mb-2 shadow-xl`}>
                  {badge.emoji}
                </div>
                <p className="font-black text-sm text-gray-800">{badge.name}</p>
                <p className="text-xs text-gray-500">{badge.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-r from-red-500 to-red-700 rounded-3xl p-7 text-white text-center mb-8"
        >
          <div className="text-4xl mb-3">🩸❤️🌍</div>
          <h2 className="text-2xl font-black mb-3">Thank You For Learning About Blood And Saving Lives!</h2>
          <p className="text-red-100 leading-relaxed max-w-lg mx-auto">
            You are now a Blood Hero! Share what you've learned with your friends and family.
            Consider becoming a blood donor when you turn 18 — your one donation can save up to 3 lives!
          </p>
        </motion.div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-xl cursor-pointer"
            style={{ background: "linear-gradient(135deg, #118ab2, #06d6a0)" }}
          >
            <Download size={20} /> Download Certificate
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white border-2 border-red-200 text-red-600 font-bold text-lg shadow-lg cursor-pointer hover:bg-red-50 transition-colors"
          >
            <RefreshCw size={20} /> Start Again
          </motion.button>
        </div>
      </div>
    </div>
  );
}
