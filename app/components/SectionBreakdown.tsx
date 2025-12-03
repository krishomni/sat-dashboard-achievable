interface Module {
  name: string;
  completed: number;
  total: number;
  mastery: number;
}

interface Section {
  progress: number;
  score: number;
  modules: Module[];
}

interface SectionBreakdownProps {
  sections: {
    readingWriting: Section;
    math: Section;
  };
}

export default function SectionBreakdown({ sections }: SectionBreakdownProps) {
  const renderSection = (title: string, section: Section, color: string) => (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-secondary">{section.progress}% complete</span>
          <span className="text-xl font-bold" style={{ color }}>
            {section.score}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {section.modules.map((module, idx) => (
          <div key={idx} className="group">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                {module.name}
              </span>
              <span className="text-xs text-secondary">
                {module.completed}/{module.total} lessons
              </span>
            </div>
            <div className="relative">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${(module.completed / module.total) * 100}%`,
                    backgroundColor: color
                  }}
                />
              </div>
              {/* Mastery indicator */}
              <div className="flex justify-between items-center mt-1">
                <div className="flex items-center gap-1.5">
                  {module.mastery >= 70 ? (
                    <>
                      <span className="text-xs text-green-600">●</span>
                      <span className="text-xs text-green-600 font-medium">Strong</span>
                    </>
                  ) : module.mastery >= 50 ? (
                    <>
                      <span className="text-xs text-yellow-600">●</span>
                      <span className="text-xs text-yellow-600 font-medium">Developing</span>
                    </>
                  ) : (
                    <>
                      <span className="text-xs text-orange-600">●</span>
                      <span className="text-xs text-orange-600 font-medium">Needs Practice</span>
                    </>
                  )}
                </div>
                <span className="text-xs text-secondary">{module.mastery}% mastery</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="card animate-slide-in" style={{ animationDelay: '0.1s' }}>
      <h2 className="text-xl font-bold text-primary mb-6">Section Breakdown</h2>
      
      {renderSection('Reading & Writing', sections.readingWriting, '#8b5cf6')}
      
      <div className="border-t border-gray-200 my-6" />
      
      {renderSection('Math', sections.math, '#3b82f6')}
    </div>
  );
}
