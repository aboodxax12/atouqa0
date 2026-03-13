import { useEffect, useState } from 'react';
import { Sparkles, Trophy, Heart } from 'lucide-react';

interface CelebrationProps {
  userName: string;
  goalReward: string;
  onClose: () => void;
}

export function Celebration({ userName, goalReward, onClose }: CelebrationProps) {
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; delay: number }[]>(
    []
  );

  useEffect(() => {
    const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      delay: Math.random() * 0.5,
    }));
    setConfetti(confettiPieces);

    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute w-3 h-3 animate-fall"
            style={{
              left: `${piece.x}vw`,
              top: `${piece.y}vh`,
              animationDelay: `${piece.delay}s`,
              backgroundColor: ['#fbbf24', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6'][
                piece.id % 5
              ],
              borderRadius: piece.id % 2 === 0 ? '50%' : '0',
            }}
          />
        ))}

        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md mx-4 transform animate-bounce-in text-center">
          <div className="flex justify-center mb-6">
            <Trophy className="w-24 h-24 text-yellow-500 animate-pulse" />
          </div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-pink-500" />
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600">
              مبروك!
            </h2>
            <Sparkles className="w-8 h-8 text-pink-500" />
          </div>

          <p className="text-2xl font-semibold text-gray-800 mb-4">{userName}</p>

          <div className="bg-gradient-to-r from-yellow-100 to-pink-100 rounded-2xl p-6 mb-6">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" fill="currentColor" />
            <p className="text-xl font-medium text-gray-700">وصلت للهدف!</p>
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mt-2">
              {goalReward}
            </p>
          </div>

          <button
            onClick={onClose}
            className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-105"
          >
            رائع!
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-fall {
          animation: fall 3s linear forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
