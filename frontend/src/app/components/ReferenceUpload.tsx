import { useState } from 'react';
import { Upload, Check, Image as ImageIcon } from 'lucide-react';

interface ReferenceUploadProps {
  entities: string[];
  onComplete: (references: Record<string, string>) => void;
}

export function ReferenceUpload({ entities, onComplete }: ReferenceUploadProps) {
  const [references, setReferences] = useState<Record<string, string>>({});

  const handleFileUpload = (entity: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setReferences((prev) => ({ ...prev, [entity]: dataUrl }));
      };
      reader.readAsDataURL(file);
    }
  };

  const allUploaded = entities.every((entity) => references[entity]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Upload className="w-5 h-5 text-blue-600" />
        <h2>4. Upload Reference Images</h2>
      </div>

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg mb-6">
        <p className="text-sm text-amber-800">
          Upload reference images for each entity. These will guide the AI in generating consistent visuals throughout the video.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {entities.map((entity) => (
          <div
            key={entity}
            className={`p-4 border-2 rounded-lg transition-all ${
              references[entity]
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm">{entity}</h3>
              {references[entity] && (
                <div className="flex items-center gap-1 text-green-600">
                  <Check className="w-4 h-4" />
                  <span className="text-xs">Uploaded</span>
                </div>
              )}
            </div>

            {references[entity] ? (
              <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={references[entity]}
                  alt={entity}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => {
                    const newRefs = { ...references };
                    delete newRefs[entity];
                    setReferences(newRefs);
                  }}
                  className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center aspect-video border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-xs text-gray-500">Click to upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(entity, e)}
                  className="hidden"
                />
              </label>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => onComplete(references)}
        disabled={!allUploaded}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        Generate Scene Prompts ({Object.keys(references).length}/{entities.length})
      </button>
    </div>
  );
}
