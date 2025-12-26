import { useEffect, useRef } from 'react';
import { GitBranch } from 'lucide-react';

interface Scene {
  id: string;
  description: string;
  duration: number;
  entities: string[];
}

interface SceneGraphProps {
  scenes: Scene[];
}

export function SceneGraph({ scenes }: SceneGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw scene graph
    const nodeWidth = 180;
    const nodeHeight = 100;
    const nodeSpacing = 40;
    const startX = 50;
    const startY = 60;

    scenes.forEach((scene, index) => {
      const x = startX;
      const y = startY + index * (nodeHeight + nodeSpacing);

      // Draw connection line (except for first node)
      if (index > 0) {
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + nodeWidth / 2, y - nodeSpacing);
        ctx.lineTo(x + nodeWidth / 2, y);
        ctx.stroke();

        // Draw arrow
        ctx.beginPath();
        ctx.moveTo(x + nodeWidth / 2 - 5, y - 8);
        ctx.lineTo(x + nodeWidth / 2, y);
        ctx.lineTo(x + nodeWidth / 2 + 5, y - 8);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
      }

      // Draw node background
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, nodeWidth, nodeHeight, 8);
      ctx.fill();
      ctx.stroke();

      // Draw scene number
      ctx.fillStyle = '#1e40af';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`Scene ${index + 1}`, x + 10, y + 25);

      // Draw description (truncated)
      ctx.fillStyle = '#374151';
      ctx.font = '12px sans-serif';
      const maxWidth = nodeWidth - 20;
      const description = scene.description.length > 25 
        ? scene.description.substring(0, 25) + '...' 
        : scene.description;
      ctx.fillText(description, x + 10, y + 45);

      // Draw duration
      ctx.fillStyle = '#6b7280';
      ctx.font = '11px sans-serif';
      ctx.fillText(`${scene.duration}s`, x + 10, y + 65);

      // Draw entity count
      ctx.fillStyle = '#059669';
      ctx.fillText(`${scene.entities.length} entities`, x + 10, y + 85);

      // Draw entity details on the right
      scene.entities.forEach((entity, entityIndex) => {
        const entityX = x + nodeWidth + 20;
        const entityY = y + 20 + entityIndex * 20;

        // Draw connection to entity
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x + nodeWidth, y + 50);
        ctx.lineTo(entityX, entityY + 5);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw entity bubble
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(entityX, entityY, 100, 18, 4);
        ctx.fill();
        ctx.stroke();

        // Draw entity text
        ctx.fillStyle = '#92400e';
        ctx.font = '11px sans-serif';
        const entityText = entity.length > 12 ? entity.substring(0, 12) + '...' : entity;
        ctx.fillText(entityText, entityX + 6, entityY + 13);
      });
    });
  }, [scenes]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <GitBranch className="w-5 h-5 text-blue-600" />
        <h2>2. Scene Graph Structure</h2>
      </div>

      <div className="border border-gray-300 rounded-lg bg-gray-50 overflow-auto">
        <canvas
          ref={canvasRef}
          className="w-full"
          style={{ height: '600px' }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {scenes.map((scene, index) => (
          <div key={scene.id} className="p-3 bg-white border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-blue-600">Scene {index + 1}</span>
              <span className="text-xs text-gray-500">{scene.duration}s</span>
            </div>
            <p className="text-sm text-gray-700 mb-2">{scene.description}</p>
            <div className="flex flex-wrap gap-1">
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
        ))}
      </div>
    </div>
  );
}
