import { useState, useRef } from 'react';
import { Video } from 'lucide-react';
import { PipelineProgress } from './components/PipelineProgress';
import { ScriptInput } from './components/ScriptInput';
import { SceneGraph } from './components/SceneGraph';
import { EntityDetection } from './components/EntityDetection';
import { ReferenceUpload } from './components/ReferenceUpload';
import { ScenePrompts } from './components/ScenePrompts';
import { AssetGeneration } from './components/AssetGeneration';
import { VideoComposition } from './components/VideoComposition';

interface Scene {
  id: string;
  description: string;
  duration: number;
  entities: string[];
  prompt?: string;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [script, setScript] = useState('');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [entities, setEntities] = useState<string[]>([]);
  const [references, setReferences] = useState<Record<string, string>>({});

  // Refs for scrolling to sections
  const scriptRef = useRef<HTMLDivElement>(null);
  const sceneGraphRef = useRef<HTMLDivElement>(null);
  const entityDetectionRef = useRef<HTMLDivElement>(null);
  const referenceUploadRef = useRef<HTMLDivElement>(null);
  const scenePromptsRef = useRef<HTMLDivElement>(null);
  const assetGenerationRef = useRef<HTMLDivElement>(null);
  const videoCompositionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (step: number) => {
    const refs = [
      scriptRef,
      sceneGraphRef,
      entityDetectionRef,
      referenceUploadRef,
      scenePromptsRef,
      assetGenerationRef,
      videoCompositionRef,
    ];
    
    refs[step]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const parseScript = (inputScript: string) => {
    setScript(inputScript);

    // Mock script parsing - extract scenes and entities
    const mockScenes: Scene[] = [
      {
        id: '1',
        description: 'Opening shot of city skyline at dawn',
        duration: 5,
        entities: ['Mayor Johnson', 'City Hall'],
      },
      {
        id: '2',
        description: 'Reporter speaking at press conference',
        duration: 8,
        entities: ['Reporter Sarah Chen', 'Press Room'],
      },
      {
        id: '3',
        description: 'Interview with local business owner',
        duration: 12,
        entities: ['Business Owner Mike Torres', 'Local Shop'],
      },
      {
        id: '4',
        description: 'B-roll of community members',
        duration: 6,
        entities: ['Community Center', 'Residents'],
      },
      {
        id: '5',
        description: 'Closing remarks and call to action',
        duration: 7,
        entities: ['Reporter Sarah Chen', 'Studio'],
      },
    ];

    // Extract unique entities
    const allEntities = mockScenes.flatMap((scene) => scene.entities);
    const uniqueEntities = Array.from(new Set(allEntities));

    setScenes(mockScenes);
    setEntities(uniqueEntities);
    setCurrentStep(1);
    setTimeout(() => scrollToSection(1), 100);
  };

  const handleEntityContinue = () => {
    setCurrentStep(3);
    setTimeout(() => scrollToSection(3), 100);
  };

  const handleReferenceComplete = (refs: Record<string, string>) => {
    setReferences(refs);

    // Generate AI prompts for each scene
    const scenesWithPrompts = scenes.map((scene) => ({
      ...scene,
      prompt: `Create a professional news video scene: ${scene.description}. Include ${scene.entities.join(', ')}. Style: cinematic, broadcast quality, 1080p.`,
    }));

    setScenes(scenesWithPrompts);
    setCurrentStep(4);
    setTimeout(() => scrollToSection(4), 100);
  };

  const handleGenerateAssets = () => {
    setCurrentStep(5);
    setTimeout(() => scrollToSection(5), 100);
  };

  const handleAssetsComplete = () => {
    setCurrentStep(6);
    setTimeout(() => scrollToSection(6), 100);
  };

  const totalDuration = scenes.reduce((sum, scene) => sum + scene.duration, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Pipeline Progress */}
      <div className="fixed top-0 left-0 h-screen w-72 bg-white border-r border-gray-200 z-20 shadow-md flex flex-col">
        <PipelineProgress currentStep={currentStep} onStepClick={scrollToSection} />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto ml-72">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-10">
          <div className="px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Video className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl">Journalist Video Generator</h1>
                <p className="text-sm text-blue-100">
                  AI-powered news video creation pipeline
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="px-6 py-8 space-y-8">
          {/* Step 1: Script Input */}
          <div ref={scriptRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <ScriptInput onScriptSubmit={parseScript} />
          </div>

          {/* Step 2: Scene Graph */}
          {scenes.length > 0 && (
            <div ref={sceneGraphRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <SceneGraph scenes={scenes} />
              {currentStep === 1 && (
                <button
                  onClick={() => {
                    setCurrentStep(2);
                    setTimeout(() => scrollToSection(2), 100);
                  }}
                  className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Continue to Entity Detection
                </button>
              )}
            </div>
          )}

          {/* Step 3: Entity Detection */}
          {currentStep >= 2 && (
            <div ref={entityDetectionRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <EntityDetection entities={entities} onContinue={handleEntityContinue} />
            </div>
          )}

          {/* Step 4: Reference Upload */}
          {currentStep >= 3 && (
            <div ref={referenceUploadRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <ReferenceUpload
                entities={entities}
                onComplete={handleReferenceComplete}
              />
            </div>
          )}

          {/* Step 5: Scene Prompts */}
          {currentStep >= 4 && (
            <div ref={scenePromptsRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <ScenePrompts scenes={scenes} onGenerate={handleGenerateAssets} />
            </div>
          )}

          {/* Step 6: Asset Generation */}
          {currentStep >= 5 && (
            <div ref={assetGenerationRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <AssetGeneration scenes={scenes} onComplete={handleAssetsComplete} />
            </div>
          )}

          {/* Step 7: Video Composition */}
          {currentStep >= 6 && (
            <div ref={videoCompositionRef} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <VideoComposition totalDuration={totalDuration} />
            </div>
          )}

          {/* Info Panel */}
          {scenes.length > 0 && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="text-sm mb-2">Pipeline Status</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Scenes</p>
                  <p className="text-blue-600">{scenes.length}</p>
                </div>
                <div>
                  <p className="text-gray-500">Entities</p>
                  <p className="text-blue-600">{entities.length}</p>
                </div>
                <div>
                  <p className="text-gray-500">Duration</p>
                  <p className="text-blue-600">{totalDuration}s</p>
                </div>
                <div>
                  <p className="text-gray-500">References</p>
                  <p className="text-blue-600">
                    {Object.keys(references).length}/{entities.length}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <footer className="pb-6 text-center text-sm text-gray-500">
            <p>Journalist Video Generator • AI-Powered News Production Pipeline</p>
          </footer>
        </main>
      </div>
    </div>
  );
}