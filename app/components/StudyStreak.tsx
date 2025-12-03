interface StudyStreakProps {
  streak: number;
  totalHours: number;
}

export default function StudyStreak({ streak, totalHours }: StudyStreakProps) {
  return (
    <div className="card animate-slide-in" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-primary">Study Streak</h3>
        <span className="text-3xl">🔥</span>
      </div>
      
      <div className="text-center py-4">
        <div className="text-5xl font-bold text-accent mb-2">{streak}</div>
        <div className="text-sm text-secondary">days in a row</div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-secondary">Total Study Time</span>
          <span className="text-lg font-bold text-primary">{totalHours}h</span>
        </div>
      </div>

      {streak >= 7 && (
        <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
          <div className="text-xs font-medium text-orange-800">
            🎉 Amazing! You've studied for {streak} days straight!
          </div>
        </div>
      )}
    </div>
  );
}
