interface UpcomingSessionProps {
  session: {
    topic: string;
    duration: number;
    type: string;
  };
}

export default function UpcomingSession({ session }: UpcomingSessionProps) {
  return (
    <div className="card animate-slide-in bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Up Next</h3>
        <span className="text-2xl">📚</span>
      </div>
      
      <div className="space-y-3">
        <div>
          <div className="text-sm text-blue-100 mb-1">Topic</div>
          <div className="text-base font-semibold">{session.topic}</div>
        </div>

        <div className="flex gap-4">
          <div>
            <div className="text-sm text-blue-100 mb-1">Duration</div>
            <div className="text-base font-semibold">{session.duration} min</div>
          </div>
          <div>
            <div className="text-sm text-blue-100 mb-1">Type</div>
            <div className="text-base font-semibold">{session.type}</div>
          </div>
        </div>
      </div>

      <button className="w-full mt-5 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg">
        Start Session
      </button>
    </div>
  );
}
