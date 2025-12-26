import { useState, useEffect } from 'react';
import { Film, Download, CheckCircle } from 'lucide-react';

interface VideoCompositionProps {
  totalDuration: number;
}

export function VideoComposition({ totalDuration }: VideoCompositionProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Simulate FFmpeg composition
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Film className="w-5 h-5 text-blue-600" />
        <h2>7. FFmpeg Composition</h2>
      </div>

      {!isComplete ? (
        <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
              <Film className="w-8 h-8 text-purple-600 animate-pulse" />
            </div>
            <h3 className="mb-2">Composing Final Video</h3>
            <p className="text-sm text-gray-600">
              FFmpeg is stitching together all scene assets with transitions and audio...
            </p>
          </div>

          <div className="bg-white rounded-full h-4 overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-sm text-gray-600">{progress}%</p>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-white rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Duration</p>
              <p className="text-sm">{totalDuration}s</p>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Format</p>
              <p className="text-sm">MP4 (H.264)</p>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Resolution</p>
              <p className="text-sm">1920x1080</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="mb-2">Video Ready!</h3>
            <p className="text-sm text-gray-600">
              Your news video has been successfully generated and is ready to download.
            </p>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">final_news_video.mp4</span>
              <span className="text-xs text-gray-500">~{Math.round(totalDuration * 2.5)}MB</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Film className="w-4 h-4" />
              <span>{totalDuration}s • 1920x1080 • 60fps</span>
            </div>
          </div>

          <button className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Video
          </button>

          <div className="mt-4 pt-4 border-t border-green-200">
            <p className="text-xs text-gray-600 text-center">
              Want to make changes? You can go back to any step to refine your video.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
