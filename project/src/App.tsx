import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { supabase, User } from './lib/supabase';
import { StarCard } from './components/StarCard';
import { GoalModal } from './components/GoalModal';
import { Celebration } from './components/Celebration';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [celebration, setCelebration] = useState<{ user: User } | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('position', { ascending: true });

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateStars(userId: string, change: number) {
    try {
      const user = users.find((u) => u.id === userId);
      if (!user) return;

      const newStars = user.stars + change;
      const reachedGoal = user.stars < user.goal && newStars >= user.goal;

      const { error } = await supabase
        .from('users')
        .update({
          stars: newStars,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId);

      if (error) throw error;

      await fetchUsers();

      if (reachedGoal) {
        const updatedUser = users.find((u) => u.id === userId);
        if (updatedUser) {
          setCelebration({ user: { ...updatedUser, stars: newStars } });
        }
      }
    } catch (error) {
      console.error('Error updating stars:', error);
    }
  }

  async function updateGoal(userId: string, goal: number, reward: string) {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          goal,
          goal_reward: reward,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId);

      if (error) throw error;
      await fetchUsers();
    } catch (error) {
      console.error('Error updating goal:', error);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-300 to-pink-400 flex items-center justify-center">
        <div className="text-2xl font-bold text-white">جاري التحميل...</div>
      </div>
    );
  }

  const leftUser = users.find((u) => u.position === 'left');
  const rightUser = users.find((u) => u.position === 'right');

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-300 to-pink-400 py-6 sm:py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Heart className="w-8 sm:w-10 h-8 sm:h-10 text-white animate-pulse" fill="white" />
            <h1 className="text-3xl sm:text-5xl font-bold text-white drop-shadow-lg" dir="rtl">
              لوحة عبود و عتوقه
            </h1>
            <Heart className="w-8 sm:w-10 h-8 sm:h-10 text-white animate-pulse" fill="white" />
          </div>
          <p className="text-lg sm:text-xl text-white/90 drop-shadow" dir="rtl">
            نظام النجوم لتحفيز بعض
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12">
          {leftUser && (
            <StarCard
              user={leftUser}
              onAddStar={() => updateStars(leftUser.id, 1)}
              onRemoveStar={() => updateStars(leftUser.id, -1)}
              onSetGoal={() => setSelectedUser(leftUser)}
            />
          )}

          {rightUser && (
            <StarCard
              user={rightUser}
              onAddStar={() => updateStars(rightUser.id, 1)}
              onRemoveStar={() => updateStars(rightUser.id, -1)}
              onSetGoal={() => setSelectedUser(rightUser)}
            />
          )}
        </div>
      </div>

      {selectedUser && (
        <GoalModal
          user={selectedUser}
          onSave={(goal, reward) => updateGoal(selectedUser.id, goal, reward)}
          onClose={() => setSelectedUser(null)}
        />
      )}

      {celebration && (
        <Celebration
          userName={celebration.user.name}
          goalReward={celebration.user.goal_reward}
          onClose={() => setCelebration(null)}
        />
      )}
    </div>
  );
}

export default App;
