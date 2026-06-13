import { useState } from "react";
import { ProgressNav } from "./components/ProgressNav";
import { WelcomeScreen } from "./components/screens/WelcomeScreen";
import { IntroScreen } from "./components/screens/IntroScreen";
import { ComponentsScreen } from "./components/screens/ComponentsScreen";
import { FunctionsScreen } from "./components/screens/FunctionsScreen";
import { CirculationScreen } from "./components/screens/CirculationScreen";
import { BloodGroupsScreen } from "./components/screens/BloodGroupsScreen";
import { GameScreen } from "./components/screens/GameScreen";
import { DonationScreen } from "./components/screens/DonationScreen";
import { EmergencyScreen } from "./components/screens/EmergencyScreen";
import { QuizScreen } from "./components/screens/QuizScreen";
import { CertificateScreen } from "./components/screens/CertificateScreen";
import { AnimatePresence, motion } from "motion/react";
import { DownloadButton } from "./components/DownloadButton";

export default function App() {
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState("Explorer");
  const [quizScore, setQuizScore] = useState(0);

  const next = () => setStep((s) => Math.min(10, s + 1));

  const handleStart = (name: string) => {
    setUserName(name);
    next();
  };

  const handleQuizFinish = (score: number) => {
    setQuizScore(score);
    next();
  };

  const handleRestart = () => {
    setStep(0);
    setUserName("Explorer");
    setQuizScore(0);
  };

  const screens = [
    <WelcomeScreen key="welcome" onStart={handleStart} />,
    <IntroScreen key="intro" userName={userName} onNext={next} />,
    <ComponentsScreen key="components" onNext={next} />,
    <FunctionsScreen key="functions" onNext={next} />,
    <CirculationScreen key="circulation" onNext={next} />,
    <BloodGroupsScreen key="groups" onNext={next} />,
    <GameScreen key="game" onNext={next} />,
    <DonationScreen key="donation" onNext={next} />,
    <EmergencyScreen key="emergency" onNext={next} />,
    <QuizScreen key="quiz" onFinish={handleQuizFinish} />,
    <CertificateScreen key="cert" userName={userName} score={quizScore} onRestart={handleRestart} />,
  ];

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <DownloadButton />
      {step > 0 && <ProgressNav currentStep={step} onNavigate={setStep} />}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {screens[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
