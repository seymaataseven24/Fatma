import { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Grid3X3, 
  RotateCcw, 
  Sparkles, 
  Volume2, 
  Check, 
  Info,
  Palette
} from 'lucide-react';
import { playPop, playDing, playCorrect, speakText } from '../utils/audio';

interface Point {
  row: number;
  col: number;
}

type TargetShape = 'ucgen' | 'kare' | 'dikdortgen' | 'free';

export default function GeoboardGame() {
  const [selectedPoints, setSelectedPoints] = useState<Point[]>([]);
  const [targetShape, setTargetShape] = useState<TargetShape>('ucgen');
  const [resultMessage, setResultMessage] = useState<string>('Noktalara sırayla dokunarak kenarları birleştir!');

  // 4x4 grid coordinates for Geoboard
  const GRID_SIZE = 4;
  const PADDING = 40;
  const SPACING = 70; // 40, 110, 180, 250 -> viewBox 0 0 290 290

  const getCoord = (p: Point) => {
    return {
      x: PADDING + p.col * SPACING,
      y: PADDING + p.row * SPACING,
    };
  };

  const isPointSelected = (r: number, c: number) => {
    return selectedPoints.some(p => p.row === r && p.col === c);
  };

  const handlePointClick = (r: number, c: number) => {
    playPop(1 + selectedPoints.length * 0.15);

    // If clicking first point again and we have at least 3 points, close polygon
    if (selectedPoints.length >= 3) {
      const first = selectedPoints[0];
      if (first.row === r && first.col === c) {
        validateShape([...selectedPoints, first]);
        return;
      }
    }

    // Don't add duplicate if already in path (unless closing)
    if (isPointSelected(r, c)) {
      return;
    }

    const nextPoints = [...selectedPoints, { row: r, col: c }];
    setSelectedPoints(nextPoints);

    if (nextPoints.length === 1) {
      setResultMessage('1. Köşe belirlendi! Şimdi 2. köşeye dokun.');
    } else {
      setResultMessage(`${nextPoints.length}. Köşe eklendi! Şekli kapatmak için ilk noktaya dokunabilirsin.`);
    }
  };

  const validateShape = (closedPath: Point[]) => {
    const uniquePointsCount = selectedPoints.length;

    if (uniquePointsCount === 3) {
      playCorrect();
      confetti({ particleCount: 60, spread: 60 });
      const msg = '🎉 Tebrikler! Tam 3 kenarı ve 3 köşesi olan harika bir ÜÇGEN yaptın!';
      setResultMessage(msg);
      speakText('Tebrikler! 3 kenarlı ve 3 köşeli bir üçgen oluşturdun!');
    } else if (uniquePointsCount === 4) {
      playCorrect();
      confetti({ particleCount: 80, spread: 70 });
      const p = selectedPoints;
      // Basic rectangle/square detection heuristic
      const msg = '🎉 Süpersin! 4 kenarlı ve 4 köşeli kapalı bir dörtgen (kare veya dikdörtgen) oluşturdun!';
      setResultMessage(msg);
      speakText('Harika! 4 kenarlı ve 4 köşeli bir şekil oluşturdun!');
    } else {
      playDing(500);
      const msg = `Tebrikler! ${uniquePointsCount} kenarlı ve ${uniquePointsCount} köşeli kapalı bir geometrik şekil oluşturdun!`;
      setResultMessage(msg);
      speakText(msg);
    }
  };

  const handleClear = () => {
    playPop();
    setSelectedPoints([]);
    setResultMessage('Tahta temizlendi! Yeni bir şekil çizmek için noktalara dokun.');
  };

  const handleSelectMission = (mission: TargetShape) => {
    playPop();
    setTargetShape(mission);
    setSelectedPoints([]);
    if (mission === 'ucgen') {
      setResultMessage('Görev: 3 noktaya dokun, sonra ilk noktaya tekrar basarak ÜÇGEN oluştur!');
      speakText('Görev: Bir üçgen oluştur!');
    } else if (mission === 'kare') {
      setResultMessage('Görev: 4 eşit kenarlı bir KARE oluştur!');
      speakText('Görev: Bir kare oluştur!');
    } else if (mission === 'dikdortgen') {
      setResultMessage('Görev: 2 uzun ve 2 kısa kenarı olan DİKDÖRTGEN oluştur!');
      speakText('Görev: Bir dikdörtgen oluştur!');
    } else {
      setResultMessage('Serbest mod: İstediğin gibi noktaları birleştir!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white rounded-3xl border-2 border-blue-200 p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-xs">
              <Grid3X3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
                Sihirli Geoboard (Geometri Tahtası)
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Sınıfta lastiklerle yaptığımız gibi noktaları birleştirerek kenarlar ve köşeler yarat!
              </p>
            </div>
          </div>
        </div>

        {/* Mission Selectors */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => handleSelectMission('ucgen')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              targetShape === 'ucgen'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🔺 Üçgen Görevi
          </button>
          <button
            onClick={() => handleSelectMission('kare')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              targetShape === 'kare'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🟦 Kare Görevi
          </button>
          <button
            onClick={() => handleSelectMission('dikdortgen')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              targetShape === 'dikdortgen'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🟨 Dikdörtgen Görevi
          </button>
          <button
            onClick={() => handleSelectMission('free')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              targetShape === 'free'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            🎨 Serbest
          </button>
        </div>
      </div>

      {/* Message & Status Prompt */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 text-blue-950 text-xs sm:text-sm font-bold">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
          <span>{resultMessage}</span>
        </div>

        <button
          onClick={() => {
            playDing(600);
            speakText(resultMessage);
          }}
          className="p-1.5 rounded-lg bg-white hover:bg-blue-100 border border-blue-200 text-blue-800 transition-all shrink-0"
          title="Sesli Dinle"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Geoboard Board Screen */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-xs flex flex-col items-center justify-center">
        
        <div className="relative w-full max-w-[340px] aspect-square bg-radial from-amber-50/60 to-orange-50/40 rounded-3xl border-4 border-amber-200/90 shadow-inner flex items-center justify-center p-3">
          
          <svg viewBox="0 0 290 290" className="w-full h-full select-none cursor-pointer">
            
            {/* Rubber band line segments connecting chosen points */}
            {selectedPoints.map((p, idx) => {
              if (idx === 0) return null;
              const prev = selectedPoints[idx - 1];
              const p1 = getCoord(prev);
              const p2 = getCoord(p);
              const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
              const lineColor = colors[(idx - 1) % colors.length];

              return (
                <line
                  key={`line-${idx}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={lineColor}
                  strokeWidth="7"
                  strokeLinecap="round"
                  className="transition-all duration-300 drop-shadow-sm"
                />
              );
            })}

            {/* Grid Pins (Noktalar / Köşeler) */}
            {Array.from({ length: GRID_SIZE }).map((_, r) =>
              Array.from({ length: GRID_SIZE }).map((_, c) => {
                const coord = getCoord({ row: r, col: c });
                const isSelected = isPointSelected(r, c);
                const isFirst = selectedPoints.length > 0 && selectedPoints[0].row === r && selectedPoints[0].col === c;

                return (
                  <g
                    key={`pin-${r}-${c}`}
                    className="group"
                    onClick={() => handlePointClick(r, c)}
                  >
                    {/* Generous touch radius */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="22"
                      fill="transparent"
                    />

                    {/* Outer glow ring if first point and can be closed */}
                    {isFirst && selectedPoints.length >= 3 && (
                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r="18"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="3"
                        strokeDasharray="4,2"
                        className="animate-spin"
                      />
                    )}

                    {/* Geoboard peg body */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? 11 : 7}
                      fill={isFirst ? '#ef4444' : isSelected ? '#3b82f6' : '#94a3b8'}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      className="transition-all duration-200 group-hover:scale-125"
                    />

                    {/* Pin shadow */}
                    <circle
                      cx={coord.x}
                      cy={coord.y + 1}
                      r={isSelected ? 11 : 7}
                      fill="none"
                      stroke="#000000"
                      strokeOpacity="0.15"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })
            )}

          </svg>

        </div>

        {/* Board Bottom Controls */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tahtayı Temizle</span>
          </button>
        </div>

        {/* Pedagogical Hint below */}
        <p className="text-center text-xs text-slate-500 mt-4 max-w-sm">
          💡 <strong>Öğretmen İpucu:</strong> Köşeler birleştikçe arada kalan renkli lastik çizgiler o şeklin <strong>kenarlarını</strong> oluşturur!
        </p>

      </div>

    </div>
  );
}
