interface ProgressOverviewProps {
  data: {
    overallProgress: number;
    currentScore: number;
    targetScore: number;
    initialScore: number;
    targetTestDate: string;
  };
}

export default function ProgressOverview({ data }: ProgressOverviewProps) {
  const scoreGain = data.currentScore - data.initialScore;
  const scoreRemaining = data.targetScore - data.currentScore;
  const progressToTarget = ((data.currentScore - data.initialScore) / (data.targetScore - data.initialScore)) * 100;

  return (
    <div className="card animate-slide-in">
      <h2 className="text-xl font-bold text-primary mb-6">Your Progress</h2>
      
      {/* Overall Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm font-medium text-secondary">Course Completion</span>
          <span className="text-2xl font-bold text-accent">{data.overallProgress}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${data.overallProgress}%` }}
          />
        </div>
      </div>

      {/* Score Progress */}
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-sm text-secondary mb-1">Starting Score</div>
          <div className="text-3xl font-bold text-primary">{data.initialScore}</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-white opacity-10 animate-pulse-subtle" />
          <div className="relative">
            <div className="text-sm text-blue-100 mb-1">Current Score</div>
            <div className="text-3xl font-bold text-white">{data.currentScore}</div>
            <div className="text-xs text-blue-100 mt-1">+{scoreGain} points</div>
          </div>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <div className="text-sm text-secondary mb-1">Target Score</div>
          <div className="text-3xl font-bold text-primary">{data.targetScore}</div>
          <div className="text-xs text-secondary mt-1">{scoreRemaining} to go</div>
        </div>
      </div>

      {/* Progress to Target */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-100">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm font-medium text-secondary">Progress to Target</div>
            <div className="text-lg font-bold text-primary mt-1">
              {progressToTarget.toFixed(0)}% of your goal
            </div>
          </div>
          <div className="text-4xl">🎯</div>
        </div>
      </div>
    </div>
  );
}
