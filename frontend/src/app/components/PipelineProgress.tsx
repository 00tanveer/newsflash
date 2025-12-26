import { Check } from 'lucide-react';

interface PipelineProgressProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

const steps = [
  'Script Input',
  'Scene Graph',
  'Entity Detection',
  'Reference Upload',
  'Scene Prompts',
  'AI Generation',
  'FFmpeg Composition',
];

export function PipelineProgress({ currentStep, onStepClick }: PipelineProgressProps) {
  return (
    <div className="w-52 bg-white border-r border-gray-200 min-h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-sm text-gray-500 mb-4">Production Pipeline</h2>
        <div className="space-y-1">
          {steps.map((step, index) => (
            <div key={index}>
              <button
                onClick={() => onStepClick(index)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  index === currentStep
                    ? 'bg-blue-50 text-blue-700'
                    : index < currentStep
                    ? 'text-gray-700 hover:bg-gray-50'
                    : 'text-gray-400'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                    index < currentStep
                      ? 'bg-green-500 text-white'
                      : index === currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentStep ? <Check className="w-3 h-3" /> : index + 1}
                </div>
                <span className="text-sm leading-tight">{step}</span>
              </button>
              {index < steps.length - 1 && (
                <div className="ml-[13px] h-8 w-0.5 bg-gray-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}