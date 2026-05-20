import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Stage, Layer, Image as KonvaImage, Line, Circle } from 'react-konva';
import useImage from 'use-image';
import api from '../api';

const AnnotationWorkspace = () => {
  const { slideId } = useParams();
  const navigate = useNavigate();
  const [slide, setSlide] = useState(null);
  
  const [image] = useImage(slide?.image_url || '');
  
  // Canvas State
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [tool, setTool] = useState('pan'); // 'pan', 'surface', 'tumour'
  const [magnification, setMagnification] = useState('10x');
  
  // Drawing State
  const [surfacePoints, setSurfacePoints] = useState([]);
  const [tumourPoints, setTumourPoints] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  
  const stageRef = useRef(null);

  useEffect(() => {
    // Fetch slide details
    // For now, we will just simulate this since we don't have a specific get_slide endpoint yet
    // In a full implementation, we'd fetch the specific slide image URL.
    setSlide({
      id: slideId,
      // We will proxy the image through the backend later, or just load it if we know the path
      image_url: `http://127.0.0.1:5000/api/doi/slide_image/${slideId}` 
    });
  }, [slideId]);

  const handleWheel = (e) => {
    e.evt.preventDefault();
    const scaleBy = 1.1;
    const stage = e.target.getStage();
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };

    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;
    setScale(newScale);
    setPosition({
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    });
  };

  const handleMouseDown = (e) => {
    if (tool === 'pan') return;
    setIsDrawing(true);
    const pos = e.target.getStage().getRelativePointerPosition();
    if (tool === 'surface') {
      setSurfacePoints([...surfacePoints, pos.x, pos.y]);
    } else if (tool === 'tumour') {
      setTumourPoints([...tumourPoints, pos.x, pos.y]);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || tool === 'pan') return;
    const stage = e.target.getStage();
    const point = stage.getRelativePointerPosition();
    
    if (tool === 'surface') {
      let newPoints = surfacePoints.concat([point.x, point.y]);
      setSurfacePoints(newPoints);
    } else if (tool === 'tumour') {
      let newPoints = tumourPoints.concat([point.x, point.y]);
      setTumourPoints(newPoints);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const calculateDOI = async () => {
    if (surfacePoints.length < 4 || tumourPoints.length < 4) {
      alert('Please draw both the surface line and the tumour contour.');
      return;
    }

    try {
      const response = await api.post('/doi/calculate', {
        slide_id: slideId,
        surface_points: surfacePoints,
        tumour_points: tumourPoints,
        magnification: magnification
      });

      if (response.data.success) {
        alert(`Calculated DOI: ${response.data.doi_mm.toFixed(2)} mm`);
        // We could navigate back to the case or dashboard here
      }
    } catch (error) {
      console.error(error);
      alert('Failed to calculate DOI.');
    }
  };

  const clearCanvas = () => {
    setSurfacePoints([]);
    setTumourPoints([]);
  };

  return (
    <div className="flex flex-col h-full bg-surface-container">
      {/* Toolbar */}
      <div className="flex items-center gap-4 p-4 bg-surface border-b border-outline-variant">
        <h2 className="font-title-md text-on-surface mr-4">Slide Annotation</h2>
        
        <div className="flex items-center gap-2 border-r border-outline-variant pr-4">
          <button 
            className={`px-3 py-1.5 rounded flex items-center gap-2 ${tool === 'pan' ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}
            onClick={() => setTool('pan')}
          >
            <span className="material-symbols-outlined text-sm">pan_tool</span> Pan
          </button>
          <button 
            className={`px-3 py-1.5 rounded flex items-center gap-2 ${tool === 'surface' ? 'bg-success text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}
            onClick={() => setTool('surface')}
          >
            <span className="material-symbols-outlined text-sm">edit</span> Surface Line
          </button>
          <button 
            className={`px-3 py-1.5 rounded flex items-center gap-2 ${tool === 'tumour' ? 'bg-danger text-on-primary' : 'bg-surface-container text-on-surface-variant'}`}
            onClick={() => setTool('tumour')}
          >
            <span className="material-symbols-outlined text-sm">draw</span> Tumour Area
          </button>
        </div>

        <div className="flex items-center gap-2 border-r border-outline-variant pr-4">
          <label className="font-label-md text-on-surface">Magnification:</label>
          <select 
            value={magnification} 
            onChange={(e) => setMagnification(e.target.value)}
            className="p-1 border border-outline-variant rounded bg-surface"
          >
            <option value="4x">4x</option>
            <option value="10x">10x</option>
            <option value="20x">20x</option>
            <option value="40x">40x</option>
          </select>
        </div>

        <button onClick={clearCanvas} className="px-3 py-1.5 text-on-surface-variant hover:text-danger ml-auto">Clear</button>
        <button onClick={calculateDOI} className="px-4 py-1.5 bg-primary text-on-primary font-label-large rounded-lg hover:opacity-90 transition-opacity">
          Calculate DOI
        </button>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-hidden bg-[#e0e0e0]" style={{ cursor: tool === 'pan' ? 'grab' : 'crosshair' }}>
        <Stage
          width={window.innerWidth - 240} // subtract sidebar
          height={window.innerHeight - 48 - 64} // subtract header and toolbar approx
          onWheel={handleWheel}
          scaleX={scale}
          scaleY={scale}
          x={position.x}
          y={position.y}
          draggable={tool === 'pan'}
          onDragEnd={(e) => {
            setPosition({ x: e.target.x(), y: e.target.y() });
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          ref={stageRef}
        >
          <Layer>
            {image && <KonvaImage image={image} />}
            
            <Line
              points={surfacePoints}
              stroke="#2ecc71"
              strokeWidth={3 / scale} // keep stroke width consistent despite zoom
              tension={0.5}
              lineCap="round"
              lineJoin="round"
            />
            
            <Line
              points={tumourPoints}
              stroke="#e74c3c"
              strokeWidth={3 / scale}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
            />
          </Layer>
        </Stage>
      </div>
    </div>
  );
};

export default AnnotationWorkspace;
