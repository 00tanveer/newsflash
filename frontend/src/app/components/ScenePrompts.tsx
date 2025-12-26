import { Cog, FileText } from 'lucide-react';

interface Scene {
  id: string;
  description: string;
  duration: number;
  entities: string[];
  prompt?: string;
}

interface ScenePromptsProps {
  scenes: Scene[];
  onGenerate: () => void;
}

export function ScenePrompts({ scenes, onGenerate }: ScenePromptsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-blue-600" />
        <h2>5. AI-Ready Scene Prompts</h2>
      </div>

      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg mb-6">
        <p className="text-sm text-purple-800">
          Scene prompts have been generated with entity references. These will be sent to the AI for image/video generation.
        </p>
      </div>

      <div className="space-y-3">
        {scenes.map((scene, index) => (
          <div key={scene.id} className="p-4 bg-white border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                  Scene {index + 1}
                </span>
                <span className="text-xs text-gray-500">{scene.duration}s</span>
              </div>
              <div className="flex gap-1">
                {scene.entities.map((entity, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded"
                  >
                    {entity}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">AI Prompt:</p>
              <p className="text-sm text-gray-800 font-mono">{scene.prompt}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onGenerate}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
      >
        <Cog className="w-5 h-5" />
        Generate AI Assets
      </button>
    </div>
  );
}
