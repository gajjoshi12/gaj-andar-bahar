import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";

const WinnerModal = ({ show, onClose, winner }: { show: boolean; onClose: () => void; winner: number | null }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (show) {
      setShowConfetti(true);
      console.log("Winner:", winner);

      // Play the audio when modal opens
      const audio = new Audio("/assets/winner-sound.mp3");
      // audio.play();

      // Hide the modal after 7 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      // Stop confetti after 5 seconds
      const confettiTimer = setTimeout(() => {
        setShowConfetti(false);
      }, 5000);

      return () => {
        clearTimeout(timer);
        clearTimeout(confettiTimer);
      };
    }
  }, [show, onClose]);

  if (!show) return null;

  const isAndar = winner === 0;
  const winnerColor = isAndar ? "#3B82F6" : "#EF4444";
  const winnerGradient = isAndar
    ? "linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #1e40af 100%)"
    : "linear-gradient(135deg, #5f1e1e 0%, #dc2626 50%, #991b1b 100%)";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed h-screen w-full z-50 inset-0 flex items-center justify-center"
          style={{
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 100%)",
            backdropFilter: "blur(8px)",
          }}
        >
          {showConfetti && <Confetti numberOfPieces={500} recycle={true} colors={['#FFD700', '#FFA500', '#FF8C00', '#DAA520', '#B8860B', winnerColor]} />}

          {/* Animated background rays */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%]"
              style={{
                background: `conic-gradient(from 0deg, transparent, rgba(255, 215, 0, 0.1), transparent, rgba(255, 215, 0, 0.1), transparent, rgba(255, 215, 0, 0.1), transparent, rgba(255, 215, 0, 0.1), transparent)`,
              }}
            />
          </div>

          {/* Floating golden particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: "radial-gradient(circle, #FFD700 0%, #FFA500 100%)",
                boxShadow: "0 0 10px #FFD700, 0 0 20px #FFA500",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 1, 0.3],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          <motion.div
            initial={{ scale: 0, rotateY: -180 }}
            animate={{ scale: 1, rotateY: 0 }}
            exit={{ scale: 0, rotateY: 180 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Outer glow ring */}
            <motion.div
              animate={{
                boxShadow: [
                  `0 0 60px 20px ${winnerColor}40, 0 0 120px 40px ${winnerColor}20`,
                  `0 0 80px 30px ${winnerColor}60, 0 0 150px 60px ${winnerColor}30`,
                  `0 0 60px 20px ${winnerColor}40, 0 0 120px 40px ${winnerColor}20`,
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-[40px]"
              style={{ margin: "-20px" }}
            />

            {/* Main modal container */}
            <div
              className="relative p-2 rounded-[40px]"
              style={{
                background: "linear-gradient(135deg, #FFD700 0%, #FFA500 25%, #DAA520 50%, #B8860B 75%, #FFD700 100%)",
                boxShadow: "0 25px 80px rgba(0,0,0,0.5), inset 0 2px 10px rgba(255,255,255,0.3)",
              }}
            >
              {/* Inner container with gradient background */}
              <div
                className="relative rounded-[35px] px-20 py-16 min-w-[700px] flex flex-col items-center overflow-hidden"
                style={{
                  background: winnerGradient,
                  boxShadow: "inset 0 -10px 30px rgba(0,0,0,0.3), inset 0 10px 30px rgba(255,255,255,0.1)",
                }}
              >
                {/* Top decorative crown/royal element */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 left-1/2 -translate-x-1/2 text-7xl"
                  style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}
                >
                  👑
                </motion.div>

                {/* Decorative corner ornaments */}
                <div className="absolute top-4 left-4 text-4xl opacity-60">✦</div>
                <div className="absolute top-4 right-4 text-4xl opacity-60">✦</div>
                <div className="absolute bottom-4 left-4 text-4xl opacity-60">✦</div>
                <div className="absolute bottom-4 right-4 text-4xl opacity-60">✦</div>

                {/* "WINNER" header with glow */}
                <motion.div
                  animate={{
                    textShadow: [
                      "0 0 20px #FFD700, 0 0 40px #FFD700, 0 0 60px #FFA500",
                      "0 0 30px #FFD700, 0 0 60px #FFD700, 0 0 90px #FFA500",
                      "0 0 20px #FFD700, 0 0 40px #FFD700, 0 0 60px #FFA500",
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-6xl font-black tracking-[0.3em] mb-8"
                  style={{
                    background: "linear-gradient(to bottom, #FFF9E6 0%, #FFD700 50%, #B8860B 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
                  }}
                >
                  WINNER
                </motion.div>

                {/* Decorative line */}
                <div
                  className="w-48 h-1 rounded-full mb-8"
                  style={{
                    background: "linear-gradient(90deg, transparent, #FFD700, transparent)",
                  }}
                />

                {/* Winner image with pulsing ring */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="relative mb-8"
                >
                  {/* Animated ring behind image */}
                  <motion.div
                    animate={{
                      boxShadow: [
                        `0 0 0 8px ${winnerColor}60, 0 0 0 16px ${winnerColor}30, 0 0 0 24px ${winnerColor}10`,
                        `0 0 0 12px ${winnerColor}80, 0 0 0 24px ${winnerColor}40, 0 0 0 36px ${winnerColor}20`,
                        `0 0 0 8px ${winnerColor}60, 0 0 0 16px ${winnerColor}30, 0 0 0 24px ${winnerColor}10`,
                      ]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 rounded-full"
                    style={{ margin: "-10px" }}
                  />

                  {winner === 0 && (
                    <img
                      src="/assets/blue_a.png"
                      alt="Andar Wins"
                      className="w-48 h-48 relative z-10"
                      style={{
                        filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))",
                      }}
                    />
                  )}
                  {winner === 1 && (
                    <img
                      src="/assets/red_b.png"
                      alt="Bahar Wins"
                      className="w-48 h-48 relative z-10"
                      style={{
                        filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))",
                      }}
                    />
                  )}
                </motion.div>

                {/* Winner name with animations */}
                <motion.div
                  animate={{
                    scale: [1, 1.02, 1],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-8xl font-black tracking-wider mb-6"
                  style={{
                    background: "linear-gradient(to bottom, #FFFFFF 0%, #FFD700 40%, #FFA500 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: "0 8px 16px rgba(0,0,0,0.3)",
                    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
                  }}
                >
                  {isAndar ? "ANDAR" : "BAHAR"}
                </motion.div>

                {/* "WINS!!" text with glow animation */}
                <motion.div
                  animate={{
                    textShadow: [
                      "0 0 10px #FFD700, 0 0 20px #FFD700",
                      "0 0 20px #FFD700, 0 0 40px #FFD700",
                      "0 0 10px #FFD700, 0 0 20px #FFD700",
                    ]
                  }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-6xl font-black tracking-widest"
                  style={{
                    background: "linear-gradient(to bottom, #FFF9E6 0%, #FFD700 50%, #DAA520 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  ✨ WINS!! ✨
                </motion.div>

                {/* Bottom decorative elements */}
                <div className="flex gap-4 mt-8">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="text-3xl"
                    >
                      ⭐
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom ribbon/banner */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative mt-6 px-16 py-3 text-2xl font-bold tracking-widest text-amber-900"
              style={{
                background: "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
                clipPath: "polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              🎰 CONGRATULATIONS! 🎰
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WinnerModal;