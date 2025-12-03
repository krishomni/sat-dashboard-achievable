interface WeakArea {
  topic: string;
  accuracy: number;
  questionsAttempted: number;
}

interface WeakAreasProps {
  areas: WeakArea[];
}

export default function WeakAreas({ areas }: WeakAreasProps) {
  return (
    <div className="card animate-slide-in" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">Focus Areas</h2>
        <span className="text-sm text-secondary">Topics to improve</span>
      </div>
      
      <div className="space-y-4">
        {areas.map((area, idx) => (
          <div 
            key={idx} 
            className="p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-primary group-hover:text-orange-700">
                  {area.topic}
                </h3>
                <p className="text-xs text-secondary mt-1">
                  {area.questionsAttempted} questions attempted
                </p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  area.accuracy < 50 ? 'text-red-600' : 
                  area.accuracy < 60 ? 'text-orange-600' : 
                  'text-yellow-600'
                }`}>
                  {area.accuracy}%
                </div>
                <div className="text-xs text-secondary">accuracy</div>
              </div>
            </div>

            {/* Visual accuracy bar */}
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  area.accuracy < 50 ? 'bg-red-500' : 
                  area.accuracy < 60 ? 'bg-orange-500' : 
                  'bg-yellow-500'
                }`}
                style={{ width: `${area.accuracy}%` }}
              />
            </div>

            {/* Action hint */}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-secondary group-hover:text-orange-700">
                💡 Practice recommended
              </span>
              <button className="text-xs font-medium text-accent hover:text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity">
                Start Practice →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-xs text-blue-800">
          <strong>Pro tip:</strong> Focus on one weak area at a time for better retention. 
          Improving these topics could add 50-80 points to your score.
        </p>
      </div>
    </div>
  );
}
