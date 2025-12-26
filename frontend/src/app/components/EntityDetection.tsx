import { Bot, Image } from 'lucide-react';

interface EntityDetectionProps {
  entities: string[];
  onContinue: () => void;
}

export function EntityDetection({ entities, onContinue }: EntityDetectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-5 h-5 text-blue-600" />
        <h2>3. Detected Entities</h2>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800 mb-3">
          AI has detected the following entities from your script. You'll be asked to provide reference images for each.
        </p>
        <div className="flex items-center gap-2 text-sm text-blue-700">
          <Image className="w-4 h-4" />
          <span>{entities.length} unique entities identified</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {entities.map((entity, index) => (
          <div
            key={index}
            className="p-4 bg-white border-2 border-yellow-300 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-yellow-100 rounded-full">
              <span className="text-lg">👤</span>
            </div>
            <p className="text-center text-sm">{entity}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onContinue}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Continue to Reference Upload
      </button>
    </div>
  );
}
