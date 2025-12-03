interface PracticeTest {
  date: string;
  score: number;
  readingWriting: number;
  math: number;
}

interface PracticeTestsProps {
  tests: PracticeTest[];
  compact?: boolean;
}

export default function PracticeTests({ tests, compact = false }: PracticeTestsProps) {
  const maxScore = 1600;
  const scoreImprovement = tests.length > 1 ? tests[tests.length - 1].score - tests[0].score : 0;
  const avgImprovement = scoreImprovement / (tests.length - 1);

  if (compact) {
    return (
      <div className="card animate-slide-in" style={{ animationDelay: '0.3s' }}>
        <h3 className="text-lg font-semibold text-primary mb-4">Practice Test Scores</h3>
        
        <div className="space-y-3">
          {tests.map((test, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm text-secondary">{test.date}</span>
              <span className="text-lg font-bold text-primary">{test.score}</span>
            </div>
          ))}
        </div>

        {scoreImprovement > 0 && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="text-xs text-green-800">
              📈 +{scoreImprovement} points improvement
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="card animate-slide-in">
      <h2 className="text-xl font-bold text-primary mb-6">Practice Test Performance</h2>
      
      {/* Score Improvement Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
          <div className="text-sm text-green-700 mb-1">Total Improvement</div>
          <div className="text-3xl font-bold text-green-700">+{scoreImprovement}</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-700 mb-1">Tests Taken</div>
          <div className="text-3xl font-bold text-blue-700">{tests.length}</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg border border-purple-200">
          <div className="text-sm text-purple-700 mb-1">Avg Per Test</div>
          <div className="text-3xl font-bold text-purple-700">+{Math.round(avgImprovement)}</div>
        </div>
      </div>

      {/* Visual Score Chart */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-secondary mb-4">Score Progression</h3>
        <div className="relative h-48 bg-gradient-to-b from-blue-50 to-white rounded-lg p-4 border border-gray-200">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-secondary py-4">
            <span>1600</span>
            <span>1400</span>
            <span>1200</span>
            <span>1000</span>
          </div>

          {/* Chart area */}
          <div className="ml-12 h-full flex items-end justify-around gap-4">
            {tests.map((test, idx) => {
              const heightPercent = (test.score / maxScore) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col items-center">
                    {/* Score label */}
                    <div className="text-sm font-bold text-blue-700 mb-1">
                      {test.score}
                    </div>
                    {/* Bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-700 hover:from-blue-600 hover:to-blue-500 cursor-pointer relative group"
                      style={{ height: `${heightPercent * 0.8}%` }}
                    >
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs rounded py-2 px-3 whitespace-nowrap">
                        <div>R&W: {test.readingWriting}</div>
                        <div>Math: {test.math}</div>
                      </div>
                    </div>
                    {/* Date label */}
                    <div className="text-xs text-secondary mt-2">{test.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-secondary mb-4">Section Scores</h3>
        <div className="space-y-3">
          {tests.map((test, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-primary">{test.date}</span>
                <span className="text-xl font-bold text-accent">{test.score}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">Reading & Writing:</span>
                  <span className="font-medium text-primary">{test.readingWriting}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Math:</span>
                  <span className="font-medium text-primary">{test.math}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Test CTA */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold mb-1">Ready for your next practice test?</h4>
            <p className="text-sm text-blue-100">
              Taking regular practice tests helps track progress and build test-day confidence
            </p>
          </div>
          <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap ml-4">
            Start Test
          </button>
        </div>
      </div>
    </div>
  );
}
