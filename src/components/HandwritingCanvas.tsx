'use client';

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Image, Pencil, Type, LayoutGrid, MousePointer2, Eraser, Trash2, Undo2 } from 'lucide-react';

type CanvasTool = 'select' | 'draw' | 'text' | 'image' | 'shapes';

interface HandwritingCanvasProps {
  onTextRecognized?: (text: string) => void;
  className?: string;
  placeholder?: string;
  initialText?: string;
}

// Compute HMAC-SHA512
// Key = applicationKey + hmacKey concatenated
// Message = request body
async function computeHmac(message: string, applicationKey: string, hmacKey: string): Promise<string> {
  const encoder = new TextEncoder();
  // The key is the concatenation of applicationKey and hmacKey
  const keyData = encoder.encode(applicationKey + hmacKey);
  const messageData = encoder.encode(message);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-512' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
  const hashArray = Array.from(new Uint8Array(signature));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export function HandwritingCanvas({
  onTextRecognized,
  className,
  placeholder = "Write here...",
  initialText = ""
}: HandwritingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [text, setText] = useState(initialText);
  const [activeTool, setActiveTool] = useState<CanvasTool>('text');
  const [strokes, setStrokes] = useState<Array<{ points: Array<{ x: number; y: number; t: number }> }>>([]);
  const [strokeHistory, setStrokeHistory] = useState<Array<Array<{ points: Array<{ x: number; y: number; t: number }> }>>>([]);
  const currentStrokeRef = useRef<Array<{ x: number; y: number; t: number }>>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-recognition settings
  const AUTO_CONVERT_DELAY = 1500; // ms to wait after last stroke before auto-converting
  const autoConvertTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [autoConvertCountdown, setAutoConvertCountdown] = useState<number | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const convertToTextRef = useRef<(() => Promise<void>) | null>(null);

  // Flag to skip redraw after internal stroke addition (the stroke is already drawn)
  const skipNextRedrawRef = useRef(false);

  // Sync text with parent
  useEffect(() => {
    setText(initialText);
  }, [initialText]);

  // Canvas dimensions ref
  const canvasDimensions = useRef({ width: 0, height: 0, scale: 1 });

  // Redraw all strokes on canvas
  const redrawStrokes = useCallback((strokesData: typeof strokes) => {
    const canvas = canvasRef.current;
    if (!canvas || canvasDimensions.current.width === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { scale } = canvasDimensions.current;

    // Clear and reset transform
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);

    ctx.strokeStyle = '#1A1A1A';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    strokesData.forEach(stroke => {
      if (stroke.points.length < 2) return;

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);

      for (let i = 1; i < stroke.points.length; i++) {
        const p0 = stroke.points[i - 1];
        const p1 = stroke.points[i];
        const midX = (p0.x + p1.x) / 2;
        const midY = (p0.y + p1.y) / 2;
        ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
      }

      ctx.stroke();
    });
  }, []);

  // Initialize canvas dimensions
  const initCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return false;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;

    const dpr = window.devicePixelRatio || 1;
    const width = rect.width * dpr;
    const height = rect.height * dpr;

    // Only update if dimensions actually changed
    if (canvasDimensions.current.width === width && canvasDimensions.current.height === height) {
      return true;
    }

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    canvasDimensions.current = { width, height, scale: dpr };

    return true;
  }, []);

  // Store strokes in a ref for use in resize handler
  const strokesRef = useRef(strokes);
  strokesRef.current = strokes;

  // Initialize on mount and handle resize
  useEffect(() => {
    const init = () => {
      if (initCanvasDimensions()) {
        redrawStrokes(strokesRef.current);
      }
    };

    // Try immediately and with a small delay for initial render
    init();
    const timeoutId = setTimeout(init, 50);

    const handleResize = () => {
      // Force re-initialization on resize
      canvasDimensions.current = { width: 0, height: 0, scale: 1 };
      init();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [initCanvasDimensions, redrawStrokes]);

  // Redraw when strokes change - use layout effect for synchronous update
  useLayoutEffect(() => {
    // Skip redraw if we just added a stroke internally (it's already drawn on canvas)
    if (skipNextRedrawRef.current) {
      skipNextRedrawRef.current = false;
      return;
    }

    // Ensure canvas is initialized before redrawing
    if (canvasDimensions.current.width === 0) {
      initCanvasDimensions();
    }
    if (canvasDimensions.current.width > 0) {
      redrawStrokes(strokes);
    }
  }, [strokes, redrawStrokes, initCanvasDimensions]);

  // Get coordinates
  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      const touch = e.touches[0];
      if (!touch) return null;
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (activeTool !== 'draw') return;
    e.preventDefault();

    // Cancel any pending auto-convert when user starts drawing again
    cancelAutoConvert();

    const coords = getCoordinates(e);
    if (!coords) return;

    setIsDrawing(true);
    setError(null);
    currentStrokeRef.current = [{ ...coords, t: Date.now() }];

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const { scale } = canvasDimensions.current;

    // Reset transform and apply scale for consistent drawing
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(scale, scale);

    ctx.strokeStyle = '#1A1A1A';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || activeTool !== 'draw') return;
    e.preventDefault();

    const coords = getCoordinates(e);
    if (!coords) return;

    const lastPoint = currentStrokeRef.current[currentStrokeRef.current.length - 1];
    currentStrokeRef.current.push({ ...coords, t: Date.now() });

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !lastPoint) return;

    const midX = (lastPoint.x + coords.x) / 2;
    const midY = (lastPoint.y + coords.y) / 2;

    // Continue drawing with the existing path
    ctx.lineTo(midX, midY);
    ctx.stroke();

    // Start new path segment from this point
    ctx.beginPath();
    ctx.moveTo(midX, midY);
  };

  // Cancel auto-convert timer
  const cancelAutoConvert = useCallback(() => {
    if (autoConvertTimeoutRef.current) {
      clearTimeout(autoConvertTimeoutRef.current);
      autoConvertTimeoutRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setAutoConvertCountdown(null);
  }, []);

  // Start auto-convert timer after stroke ends
  const startAutoConvertTimer = useCallback(() => {
    // Cancel any existing timer
    cancelAutoConvert();

    // Start countdown display
    const startTime = Date.now();
    setAutoConvertCountdown(AUTO_CONVERT_DELAY);

    countdownIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, AUTO_CONVERT_DELAY - elapsed);
      setAutoConvertCountdown(remaining);

      if (remaining === 0) {
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
      }
    }, 100);

    // Set the actual conversion timer
    autoConvertTimeoutRef.current = setTimeout(() => {
      cancelAutoConvert();
      // Trigger conversion - we'll call this after the ref is available
      convertToTextRef.current?.();
    }, AUTO_CONVERT_DELAY);
  }, [cancelAutoConvert]);

  const handleEnd = (e?: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    if (e) e.preventDefault();

    setIsDrawing(false);

    if (currentStrokeRef.current.length > 1) {
      // Skip redraw since the stroke is already visible on canvas
      skipNextRedrawRef.current = true;
      setStrokeHistory(prev => [...prev, strokes]);
      setStrokes(prev => [...prev, { points: [...currentStrokeRef.current] }]);

      // Start auto-convert timer after adding stroke
      startAutoConvertTimer();
    }

    currentStrokeRef.current = [];
  };

  // Convert handwriting to text
  const convertToText = async () => {
    // Use strokesRef to get current strokes (avoids stale closure issue with timer)
    const currentStrokes = strokesRef.current;
    if (currentStrokes.length === 0) return;

    setIsConverting(true);
    setError(null);

    try {
      const applicationKey = process.env.NEXT_PUBLIC_MYSCRIPT_APPLICATION_KEY;
      const hmacKey = process.env.NEXT_PUBLIC_MYSCRIPT_HMAC_KEY;

      if (!applicationKey || !hmacKey) {
        throw new Error('API keys not configured');
      }

      // Convert strokes to MyScript format
      const strokeData = currentStrokes.map(stroke => ({
        x: stroke.points.map(p => Math.round(p.x)),
        y: stroke.points.map(p => Math.round(p.y)),
        t: stroke.points.map(p => p.t)
      }));

      const requestBody = JSON.stringify({
        configuration: {
          lang: 'en_US',
          text: {
            guides: { enable: false },
            mimeTypes: ['text/plain']
          }
        },
        xDPI: 96,
        yDPI: 96,
        contentType: 'Text',
        strokeGroups: [{
          strokes: strokeData
        }]
      });

      // Compute HMAC with applicationKey + hmacKey as the key
      const hmac = await computeHmac(requestBody, applicationKey, hmacKey);

      const response = await fetch('https://cloud.myscript.com/api/v4.0/iink/batch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'applicationKey': applicationKey,
          'hmac': hmac
        },
        body: requestBody
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Error ${response.status}`);
      }

      const result = await response.json();

      if (result.exports && result.exports['text/plain']) {
        const convertedText = result.exports['text/plain'].trim();
        if (convertedText) {
          const newText = text + (text ? '\n' : '') + convertedText;
          setText(newText);
          onTextRecognized?.(newText);
          clearCanvas();
          setActiveTool('text'); // Switch to text mode to see result
        } else {
          setError('No text recognized');
        }
      }
    } catch (err) {
      console.error('Convert error:', err);
      setError(err instanceof Error ? err.message : 'Conversion failed');
    } finally {
      setIsConverting(false);
    }
  };

  // Store convertToText in ref for auto-convert timer
  convertToTextRef.current = convertToText;

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (autoConvertTimeoutRef.current) {
        clearTimeout(autoConvertTimeoutRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const handleUndo = () => {
    cancelAutoConvert();
    if (strokeHistory.length > 0) {
      const lastState = strokeHistory[strokeHistory.length - 1];
      setStrokes(lastState);
      setStrokeHistory(prev => prev.slice(0, -1));
    } else if (strokes.length > 0) {
      setStrokes([]);
    }
  };

  const clearCanvas = () => {
    cancelAutoConvert();
    if (strokes.length > 0) {
      setStrokeHistory(prev => [...prev, strokes]);
    }
    setStrokes([]);
    currentStrokeRef.current = [];
    setError(null);
  };

  const clearAll = () => {
    clearCanvas();
    setText('');
    setStrokeHistory([]);
    onTextRecognized?.('');
  };

  const handleTextChange = (value: string) => {
    setText(value);
    onTextRecognized?.(value);
  };

  // Handle image upload
  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // For now, just show a placeholder message
    // Full image support would require canvas image rendering
    setError('Image upload coming soon');
    e.target.value = ''; // Reset input
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Hidden file input for image upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Top action bar (only shown when drawing) */}
      {activeTool === 'draw' && (
        <div className="flex items-center gap-1 mb-2">
          <button
            onClick={handleUndo}
            disabled={strokes.length === 0 && strokeHistory.length === 0}
            className={cn(
              'p-2 rounded-lg transition-colors',
              strokes.length === 0 && strokeHistory.length === 0
                ? 'text-[#D8D2C8] cursor-not-allowed'
                : 'text-[#6B6B6B] hover:bg-[#EDE8DF] hover:text-[#1A1A1A]'
            )}
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={clearCanvas}
            disabled={strokes.length === 0}
            className={cn(
              'p-2 rounded-lg transition-colors',
              strokes.length === 0
                ? 'text-[#D8D2C8] cursor-not-allowed'
                : 'text-[#6B6B6B] hover:bg-[#EDE8DF] hover:text-[#1A1A1A]'
            )}
            title="Clear drawing"
          >
            <Eraser className="w-4 h-4" />
          </button>

          <div className="flex-1" />

          {strokes.length > 0 && (
            <button
              onClick={convertToText}
              disabled={isConverting}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-lg transition-colors',
                isConverting
                  ? 'bg-[#E8E2D6] text-[#9A9A9A] cursor-wait'
                  : 'bg-[#1A1A1A] text-white hover:bg-[#333333]'
              )}
            >
              {isConverting ? 'Converting...' : 'Convert to Text'}
            </button>
          )}

          <button
            onClick={clearAll}
            className="p-2 rounded-lg text-[#6B6B6B] hover:bg-red-50 hover:text-red-500 transition-colors"
            title="Clear all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mb-2 text-xs text-red-500">{error}</p>
      )}

      {/* Canvas / Text Area */}
      <div
        ref={containerRef}
        className="relative flex-1 border border-[#E8E2D6] rounded-sm bg-white/50 overflow-hidden"
      >
        {activeTool === 'draw' ? (
          <>
            <canvas
              ref={canvasRef}
              onMouseDown={handleStart}
              onMouseMove={handleMove}
              onMouseUp={handleEnd}
              onMouseLeave={() => isDrawing && handleEnd()}
              onTouchStart={handleStart}
              onTouchMove={handleMove}
              onTouchEnd={handleEnd}
              className="absolute inset-0 cursor-crosshair"
              style={{ touchAction: 'none' }}
            />
            {strokes.length === 0 && !isConverting && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="text-[#D8D2C8] text-sm">Write with mouse or stylus</p>
              </div>
            )}
            {/* Auto-convert countdown indicator */}
            {autoConvertCountdown !== null && autoConvertCountdown > 0 && !isConverting && (
              <div className="absolute bottom-2 right-2 pointer-events-none">
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-[#E8E2D6]">
                  <div className="relative w-4 h-4">
                    <svg className="w-4 h-4 -rotate-90" viewBox="0 0 24 24">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="#E8E2D6"
                        strokeWidth="2"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="#1A1A1A"
                        strokeWidth="2"
                        strokeDasharray={`${(autoConvertCountdown / AUTO_CONVERT_DELAY) * 62.83} 62.83`}
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <span className="text-xs text-[#6B6B6B]">
                    Converting in {Math.ceil(autoConvertCountdown / 1000)}s
                  </span>
                </div>
              </div>
            )}
            {isConverting && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-white/50">
                <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-[#E8E2D6]">
                  <div className="w-4 h-4 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm text-[#6B6B6B]">Converting...</span>
                </div>
              </div>
            )}
          </>
        ) : activeTool === 'text' ? (
          <textarea
            value={text}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder={placeholder}
            className="absolute inset-0 w-full h-full p-3 text-sm text-[#1A1A1A] outline-none resize-none bg-transparent"
            style={{
              backgroundImage: 'linear-gradient(#E8E2D6 1px, transparent 1px)',
              backgroundSize: '100% 24px',
              lineHeight: '24px',
            }}
          />
        ) : activeTool === 'select' ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-[#D8D2C8] text-sm">Select tool - click to select elements</p>
          </div>
        ) : activeTool === 'image' ? (
          <div
            className="absolute inset-0 flex items-center justify-center cursor-pointer hover:bg-[#F7F3EB]/50 transition-colors"
            onClick={handleImageUpload}
          >
            <div className="text-center">
              <Image className="w-8 h-8 text-[#D8D2C8] mx-auto mb-2" />
              <p className="text-[#D8D2C8] text-sm">Click to add an image</p>
            </div>
          </div>
        ) : activeTool === 'shapes' ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-[#D8D2C8] text-sm">Shapes tool - coming soon</p>
          </div>
        ) : null}
      </div>

      {/* Bottom Toolbar */}
      <div className="flex justify-center mt-3">
        <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E8E2D6] p-1">
          <button
            onClick={handleImageUpload}
            className={cn(
              'p-2 rounded transition-colors',
              activeTool === 'image'
                ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                : 'text-[#9A9A9A] hover:bg-[#F7F3EB] hover:text-[#6B6B6B]'
            )}
            title="Add Image"
          >
            <Image className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActiveTool('draw')}
            className={cn(
              'p-2 rounded transition-colors',
              activeTool === 'draw'
                ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                : 'text-[#9A9A9A] hover:bg-[#F7F3EB] hover:text-[#6B6B6B]'
            )}
            title="Writing Tool (MyScript)"
          >
            <Pencil className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActiveTool('text')}
            className={cn(
              'p-2 rounded transition-colors',
              activeTool === 'text'
                ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                : 'text-[#9A9A9A] hover:bg-[#F7F3EB] hover:text-[#6B6B6B]'
            )}
            title="Text Box"
          >
            <Type className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActiveTool('shapes')}
            className={cn(
              'p-2 rounded transition-colors',
              activeTool === 'shapes'
                ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                : 'text-[#9A9A9A] hover:bg-[#F7F3EB] hover:text-[#6B6B6B]'
            )}
            title="Add Shapes"
          >
            <LayoutGrid className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setActiveTool('select')}
            className={cn(
              'p-2 rounded transition-colors',
              activeTool === 'select'
                ? 'bg-[#F7F3EB] text-[#1A1A1A]'
                : 'text-[#9A9A9A] hover:bg-[#F7F3EB] hover:text-[#6B6B6B]'
            )}
            title="Select Tool"
          >
            <MousePointer2 className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
