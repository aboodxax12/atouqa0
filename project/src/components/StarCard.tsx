import { Star, Plus, Minus, Target } from 'lucide-react';
import { User } from '../lib/supabase';

interface StarCardProps {
  user: User;
  onAddStar: () => void;
  onRemoveStar: () => void;
  onSetGoal: () => void;
}

export function StarCard({ user, onAddStar, onRemoveStar, onSetGoal }: StarCardProps) {
  const progressPercentage = user.goal !== 0 ? Math.min((user.stars / user.goal) * 100, 100) : 0;
  const isNegative = user.stars < 0;

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 w-full sm:w-80 transform transition-all hover:scale-105">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2 sm:mb-4 text-gray-800">{user.name}</h2>

      <div className="relative mb-6 sm:mb-8">
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isNegative ? 'bg-red-400' : 'bg-gradient-to-r from-yellow-400 to-amber-500'
            }`}
            style={{ width: `${Math.abs(progressPercentage)}%` }}
          />
        </div>
        <div className="text-xs sm:text-sm text-center mt-2 text-gray-600">
          {user.stars} / {user.goal} نجوم
        </div>
      </div>

      <div className="flex items-center justify-center mb-6 sm:mb-8">
        <div className="relative">
          <div className={`text-5xl sm:text-6xl font-bold ${isNegative ? 'text-red-500' : 'text-amber-500'}`}>
            {user.stars}
          </div>
          <Star
            className={`absolute -top-2 -right-6 sm:-right-8 w-6 sm:w-8 h-6 sm:h-8 ${
              isNegative ? 'text-red-400' : 'text-yellow-400'
            }`}
            fill="currentColor"
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 mb-6 sm:mb-8 text-center">
        <div className="text-xs sm:text-sm text-gray-600 mb-1">الهدف</div>
        <div className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2">{user.goal_reward}</div>
      </div>

      <div className="flex gap-2 sm:gap-3 justify-center mb-4">
        <button
          onClick={onAddStar}
          className="flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 sm:px-6 py-3 sm:py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-110 active:scale-95 min-h-12 touch-manipulation"
        >
          <Plus className="w-4 sm:w-5 h-4 sm:h-5" />
          <Star className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" />
        </button>

        <button
          onClick={onRemoveStar}
          className="flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-4 sm:px-6 py-3 sm:py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-110 active:scale-95 min-h-12 touch-manipulation"
        >
          <Minus className="w-4 sm:w-5 h-4 sm:h-5" />
          <Star className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" />
        </button>
      </div>

      <button
        onClick={onSetGoal}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-4 py-3 rounded-xl font-semibold shadow-lg transform transition-all hover:scale-105 active:scale-95 min-h-12 text-sm sm:text-base touch-manipulation"
      >
        <Target className="w-4 h-4" />
        <span>تعديل الهدف</span>
      </button>
    </div>
  );
}
