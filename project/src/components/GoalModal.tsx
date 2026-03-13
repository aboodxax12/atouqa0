import { useState } from 'react';
import { X, Target } from 'lucide-react';
import { User } from '../lib/supabase';

interface GoalModalProps {
  user: User;
  onSave: (goal: number, reward: string) => void;
  onClose: () => void;
}

export function GoalModal({ user, onSave, onClose }: GoalModalProps) {
  const [goal, setGoal] = useState(user.goal.toString());
  const [reward, setReward] = useState(user.goal_reward);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const goalNumber = parseInt(goal);
    if (!isNaN(goalNumber) && reward.trim()) {
      onSave(goalNumber, reward);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full transform animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Target className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" />
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800">تعديل الهدف</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors touch-manipulation"
          >
            <X className="w-5 sm:w-6 h-5 sm:h-6 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              اسم الشخص
            </label>
            <div className="text-xl font-semibold text-center py-3 bg-gray-50 rounded-xl">
              {user.name}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              عدد النجوم المطلوبة
            </label>
            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-center text-xl font-semibold"
              placeholder="10"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
              المكافأة
            </label>
            <input
              type="text"
              value={reward}
              onChange={(e) => setReward(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-center text-lg"
              placeholder="نروح نتمشى"
              required
              dir="rtl"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-colors touch-manipulation min-h-12"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-105 active:scale-95 touch-manipulation min-h-12"
            >
              حفظ
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
