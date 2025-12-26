import { useState, useEffect } from 'react';
import { Video, Image, Loader } from 'lucide-react';

interface Scene {
  id: string;
  description: string;
  duration: number;
}

interface AssetGenerationProps {
  scenes: Scene[];
  onComplete: () => void;
}

export function AssetGeneration({ scenes, onComplete }: AssetGenerationProps) {
  const [generatedAssets, setGeneratedAssets] = useState<Record<string, 'generating' | 'complete'>>({});
  const [currentGenerating, setCurrentGenerating] = useState(0);

  useEffect(() => {
    // Simulate asset generation
    if (currentGenerating < scenes.length) {
      const scene = scenes[currentGenerating];
      setGeneratedAssets((prev) => ({ ...prev, [scene.id]: 'generating' }));

      const timer = setTimeout(() => {
        setGeneratedAssets((prev) => ({ ...prev, [scene.id]: 'complete' }));
        setCurrentGenerating((prev) => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [currentGenerating, scenes]);

  const allComplete = scenes.every((scene) => generatedAssets[scene.id] === 'complete');

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Video className="w-5 h-5 text-blue-600" />
        <h2>6. AI Asset Generation</h2>
      </div>

      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg mb-6">
        <p className="text-sm text-indigo-800">
          Generating images and video clips for each scene using AI...
        </p>
        <div className="mt-3 bg-white rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-500"
            style={{ width: `${(currentGenerating / scenes.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {scenes.map((scene, index) => {
          const status = generatedAssets[scene.id];
          return (
            <div
              key={scene.id}
              className={`p-4 border rounded-lg transition-all ${
                status === 'complete'
                  ? 'border-green-500 bg-green-50'
                  : status === 'generating'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      status === 'complete'
                        ? 'bg-green-200'
                        : status === 'generating'
                        ? 'bg-blue-200'
                        : 'bg-gray-200'
                    }`}
                  >
                    {status === 'generating' ? (
                      <Loader className="w-5 h-5 text-blue-600 animate-spin" />
                    ) : status === 'complete' ? (
                      <Image className="w-5 h-5 text-green-600" />
                    ) : (
                      <Video className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm">Scene {index + 1}</p>
                    <p className="text-xs text-gray-500">{scene.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  {status === 'complete' && (
                    <span className="text-xs text-green-600">✓ Generated</span>
                  )}
                  {status === 'generating' && (
                    <span className="text-xs text-blue-600">Generating...</span>
                  )}
                  {!status && <span className="text-xs text-gray-400">Queued</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={onComplete}
        disabled={!allComplete}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        Proceed to FFmpeg Composition
      </button>
    </div>
  );
}
