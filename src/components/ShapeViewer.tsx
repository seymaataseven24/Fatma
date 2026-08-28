import { useState, useEffect } from 'react';
import { ShapeData, ShapeType } from '../types';
import { SHAPES_DATA } from '../data/shapesData';
import { 
  Play, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  Info,
  Layers,
  CircleDot
} from 'lucide-react';
import { playPop, playDing, playCorrect, speakText } from '../utils/audio';

interface ShapeViewerProps {
  currentShape: ShapeData;
  onSelectShape: (shapeId: ShapeType) => void;
}

export default function ShapeViewer({ currentShape, onSelectShape }: ShapeViewerProps) {
  const [activeVertex, setActiveVertex] = useState<number | null>(null);
  const [activeEdge, setActiveEdge] = useState<number | null>(null);
  const [highlightMode, setHighlightMode] = useState<'all' | 'edges' | 'vertices'>('all');
  const [isCounting, setIsCounting] = useState(false);
  const [countingStep, setCountingStep] = useState<string>('');
  const [circleMode, setCircleMode] = useState<'both' | 'cember' | 'daire'>('both');

  // Clear highlights when shape changes
  useEffect(() => {
    setActiveVertex(null);
    setActiveEdge(null);
    setIsCounting(false);
    setCountingStep('');
  }, [currentShape.id]);

  // Voice introduction for current shape
  const handleIntroduceShape = () => {
    playDing(600);
    const text = `${currentShape.title}! ${currentShape.slogan}. ${currentShape.definition}. ${currentShape.childFriendlyRule}`;
    speakText(text);
  };

  // Interactive sequence to count edges
  const handleCountEdges = async () => {
    if (currentShape.edges.length === 0) {
      playDing(400);
      setCountingStep('Çember ve dairenin kenarı YOKTUR! Sıfır kenar!');
      speakText('Çember ve dairenin kenarı yoktur!');
      return;
    }

    setIsCounting(true);
    setHighlightMode('edges');
    setActiveVertex(null);

    for (let i = 0; i < currentShape.edges.length; i++) {
      const edge = currentShape.edges[i];
      setActiveEdge(edge.id);
      playDing(500 + i * 80);
      const stepText = `${i + 1}. Kenar: ${edge.name} (${edge.lengthDescription || 'Düz çizgi'})`;
      setCountingStep(stepText);
      speakText(`${i + 1}. Kenar`);
      await new Promise((res) => setTimeout(res, 1200));
    }

    playCorrect();
    setCountingStep(`Harika! ${currentShape.name} toplam ${currentShape.edgeCount} kenara sahiptir!`);
    speakText(`Harika! ${currentShape.name} toplam ${currentShape.edgeCount} kenara sahiptir!`);
    setIsCounting(false);
  };

  // Interactive sequence to count vertices
  const handleCountVertices = async () => {
    if (currentShape.vertices.length === 0) {
      playDing(400);
      setCountingStep('Çember ve dairenin köşesi YOKTUR! Sıfır köşe!');
      speakText('Çember ve dairenin köşesi yoktur!');
      return;
    }

    setIsCounting(true);
    setHighlightMode('vertices');
    setActiveEdge(null);

    for (let i = 0; i < currentShape.vertices.length; i++) {
      const vertex = currentShape.vertices[i];
      setActiveVertex(vertex.id);
      playPop(1 + i * 0.2);
      const stepText = `${i + 1}. Köşe: ${vertex.name}`;
      setCountingStep(stepText);
      speakText(`${i + 1}. Köşe`);
      await new Promise((res) => setTimeout(res, 1200));
    }

    playCorrect();
    setCountingStep(`Tebrikler! ${currentShape.name} toplam ${currentShape.vertexCount} köşeye sahiptir!`);
    speakText(`Tebrikler! ${currentShape.name} toplam ${currentShape.vertexCount} köşeye sahiptir!`);
    setIsCounting(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Shape Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-200/80 shadow-xs">
        {SHAPES_DATA.map((shape) => {
          const isSelected = shape.id === currentShape.id;
          return (
            <button
              key={shape.id}
              id={`shape-tab-${shape.id}`}
              onClick={() => {
                playPop();
                onSelectShape(shape.id);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-bold text-base transition-all duration-200 ${
                isSelected
                  ? `${shape.badgeColor} shadow-md scale-105 ring-2 ring-amber-300`
                  : 'text-slate-600 bg-slate-50 hover:bg-amber-50 hover:text-amber-800'
              }`}
            >
              <span className="text-xl">
                {shape.id === 'ucgen' && '🔺'}
                {shape.id === 'kare' && '🟦'}
                {shape.id === 'dikdortgen' && '🟨'}
                {shape.id === 'cember' && '⭕'}
              </span>
              <span>{shape.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left / Center: Interactive Colored Canvas */}
        <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-amber-200/80 p-5 sm:p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
          
          {/* Canvas Top Bar */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800">
                  {currentShape.title}
                </h2>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${currentShape.badgeColor}`}>
                  {currentShape.edgeCount === 0 ? '0 Kenar • 0 Köşe' : `${currentShape.edgeCount} Kenar • ${currentShape.vertexCount} Köşe`}
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium mt-0.5">
                {currentShape.slogan}
              </p>
            </div>

            <button
              id="voice-introduce-shape"
              onClick={handleIntroduceShape}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-all shadow-xs"
              title="Şekli Sesli Dinle"
            >
              <Volume2 className="w-4 h-4 text-amber-700" />
              <span>Sesli Dinle</span>
            </button>
          </div>

          {/* Counting or Status Alert Banner */}
          {countingStep && (
            <div className="mb-3 px-4 py-2 rounded-xl bg-amber-100/90 border border-amber-300 text-amber-900 text-sm font-bold flex items-center gap-2 animate-bounce-short">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{countingStep}</span>
            </div>
          )}

          {/* SVG Shape Stage */}
          <div className="relative w-full aspect-[4/3] max-h-[360px] bg-radial from-slate-50 to-amber-50/40 rounded-2xl border border-dashed border-amber-200 flex items-center justify-center p-4">
            
            {/* If Circle / Daire Mode */}
            {currentShape.id === 'cember' ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <div className="flex gap-6 sm:gap-10 items-center justify-center">
                  
                  {/* Cember (Empty inside) */}
                  <div 
                    onClick={() => {
                      playDing(580);
                      speakText('Çember! İçi boştur, örneğin simit veya hulahop!');
                      setCircleMode('cember');
                    }}
                    className={`cursor-pointer group flex flex-col items-center transition-all p-3 rounded-2xl ${
                      circleMode === 'cember' ? 'bg-rose-100/80 ring-2 ring-rose-400 scale-105' : 'hover:bg-slate-100'
                    }`}
                  >
                    <svg width="130" height="130" viewBox="0 0 130 130" className="drop-shadow-sm">
                      <circle 
                        cx="65" 
                        cy="65" 
                        r="52" 
                        fill="none" 
                        stroke="#f43f5e" 
                        strokeWidth="12" 
                        className="transition-all group-hover:stroke-rose-600"
                      />
                    </svg>
                    <div className="mt-2 text-center">
                      <span className="font-heading font-bold text-sm text-rose-700 block">ÇEMBER</span>
                      <span className="text-xs font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                        İçi BOŞ (Halka)
                      </span>
                    </div>
                  </div>

                  {/* Daire (Filled inside) */}
                  <div 
                    onClick={() => {
                      playDing(680);
                      speakText('Daire! İçi doludur, örneğin madeni para veya duvar saati!');
                      setCircleMode('daire');
                    }}
                    className={`cursor-pointer group flex flex-col items-center transition-all p-3 rounded-2xl ${
                      circleMode === 'daire' ? 'bg-rose-100/80 ring-2 ring-rose-400 scale-105' : 'hover:bg-slate-100'
                    }`}
                  >
                    <svg width="130" height="130" viewBox="0 0 130 130" className="drop-shadow-sm">
                      <circle 
                        cx="65" 
                        cy="65" 
                        r="52" 
                        fill="#fda4af" 
                        stroke="#e11d48" 
                        strokeWidth="6" 
                        className="transition-all group-hover:fill-rose-300"
                      />
                    </svg>
                    <div className="mt-2 text-center">
                      <span className="font-heading font-bold text-sm text-rose-700 block">DAİRE</span>
                      <span className="text-xs font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                        İçi DOLU (Disk)
                      </span>
                    </div>
                  </div>

                </div>

                {/* Prominent Zero Notice */}
                <div className="bg-rose-50 border border-rose-200 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-rose-800 text-center shadow-xs">
                  ✨ Hatırla: Çember ve dairenin <span className="underline decoration-rose-500 font-extrabold">köşesi ve kenarı YOKTUR</span>!
                </div>
              </div>
            ) : (
              /* Polygons: Ucgen, Kare, Dikdortgen */
              <svg 
                viewBox={currentShape.svgViewBox} 
                className="w-full h-full max-h-[300px] select-none"
              >
                <defs>
                  {/* Subtle drop shadow filter for vertices */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.25" />
                  </filter>
                </defs>

                {/* Filled subtle background interior */}
                {currentShape.polygonPoints && (
                  <polygon
                    points={currentShape.polygonPoints}
                    fill={currentShape.accentColor}
                    fillOpacity="0.08"
                    stroke="none"
                  />
                )}

                {/* Colored Edges (Kenarlar) */}
                {currentShape.edges.map((edge) => {
                  const fromV = currentShape.vertices.find(v => v.id === edge.from)!;
                  const toV = currentShape.vertices.find(v => v.id === edge.to)!;
                  const isEdgeActive = activeEdge === edge.id;
                  const midX = (fromV.x + toV.x) / 2;
                  const midY = (fromV.y + toV.y) / 2;

                  return (
                    <g 
                      key={`edge-${edge.id}`} 
                      className="cursor-pointer group"
                      onClick={() => {
                        playDing(500 + edge.id * 70);
                        setActiveEdge(edge.id);
                        setActiveVertex(null);
                        speakText(`${edge.label}, ${edge.lengthDescription || ''}`);
                      }}
                    >
                      {/* Invisible wider stroke for easy touch targets on mobile/tablet */}
                      <line
                        x1={fromV.x}
                        y1={fromV.y}
                        x2={toV.x}
                        y2={toV.y}
                        stroke="transparent"
                        strokeWidth="32"
                        strokeLinecap="round"
                      />

                      {/* Visible colorful edge stroke */}
                      <line
                        x1={fromV.x}
                        y1={fromV.y}
                        x2={toV.x}
                        y2={toV.y}
                        stroke={edge.color}
                        strokeWidth={isEdgeActive ? 14 : 9}
                        strokeLinecap="round"
                        className="transition-all duration-200"
                        style={{
                          filter: isEdgeActive ? 'drop-shadow(0 0 8px rgba(0,0,0,0.3))' : undefined,
                        }}
                      />

                      {/* Edge Label Badge */}
                      <g transform={`translate(${midX}, ${midY})`}>
                        <rect
                          x="-38"
                          y="-13"
                          width="76"
                          height="26"
                          rx="13"
                          fill="#ffffff"
                          stroke={edge.color}
                          strokeWidth="2.5"
                          filter="url(#glow)"
                        />
                        <text
                          textAnchor="middle"
                          dy="4.5"
                          fill={edge.color}
                          fontSize="11"
                          fontWeight="bold"
                          fontFamily="sans-serif"
                        >
                          {edge.label}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Colored Vertices (Köşeler) */}
                {currentShape.vertices.map((vertex) => {
                  const isVertexActive = activeVertex === vertex.id;
                  return (
                    <g
                      key={`vertex-${vertex.id}`}
                      className="cursor-pointer group"
                      onClick={() => {
                        playPop(1.1);
                        setActiveVertex(vertex.id);
                        setActiveEdge(null);
                        speakText(`${vertex.label}! Burası bir köşe!`);
                      }}
                    >
                      {/* Touch target buffer */}
                      <circle
                        cx={vertex.x}
                        cy={vertex.y}
                        r="28"
                        fill="transparent"
                      />

                      {/* Outer pulsing ring if active */}
                      {isVertexActive && (
                        <circle
                          cx={vertex.x}
                          cy={vertex.y}
                          r="22"
                          fill={vertex.color}
                          fillOpacity="0.3"
                          className="animate-ping"
                        />
                      )}

                      {/* Main Vertex Bead / Pin */}
                      <circle
                        cx={vertex.x}
                        cy={vertex.y}
                        r={isVertexActive ? 18 : 15}
                        fill={vertex.color}
                        stroke="#ffffff"
                        strokeWidth="3.5"
                        filter="url(#glow)"
                        className="transition-all duration-200 group-hover:scale-110"
                      />

                      {/* Vertex Number */}
                      <text
                        x={vertex.x}
                        y={vertex.y}
                        textAnchor="middle"
                        dy="4"
                        fill="#ffffff"
                        fontSize="12"
                        fontWeight="bold"
                        fontFamily="sans-serif"
                      >
                        {vertex.id}
                      </text>

                      {/* Floating Vertex Label Tag */}
                      <g transform={`translate(${vertex.x}, ${vertex.y > 100 ? vertex.y + 26 : vertex.y - 26})`}>
                        <rect
                          x="-32"
                          y="-10"
                          width="64"
                          height="20"
                          rx="10"
                          fill="#1e293b"
                          fillOpacity="0.85"
                        />
                        <text
                          textAnchor="middle"
                          dy="3.5"
                          fill="#ffffff"
                          fontSize="9"
                          fontWeight="bold"
                        >
                          {vertex.label}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            )}

          </div>

          {/* Interactive Action Buttons */}
          <div className="mt-4 pt-4 border-t border-amber-100 flex flex-wrap items-center justify-center gap-2.5">
            <button
              id="action-count-edges"
              disabled={isCounting}
              onClick={handleCountEdges}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-heading font-bold text-sm transition-all shadow-xs disabled:opacity-50"
            >
              <Play className="w-4 h-4 text-blue-600" />
              <span>Kenarları Say ({currentShape.edgeCount})</span>
            </button>

            <button
              id="action-count-vertices"
              disabled={isCounting}
              onClick={handleCountVertices}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 font-heading font-bold text-sm transition-all shadow-xs disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Köşeleri Say ({currentShape.vertexCount})</span>
            </button>

            <button
              id="action-highlight-all"
              onClick={() => {
                playPop();
                setActiveEdge(null);
                setActiveVertex(null);
                setHighlightMode('all');
                setCountingStep('Tüm kenar ve köşeler rengarenk gösterildi!');
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all"
            >
              <Layers className="w-4 h-4 text-slate-500" />
              <span>Işıkları Sıfırla</span>
            </button>
          </div>

        </div>

        {/* Right: Pedagogical Explanations & Rule Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Pedagogical Rule Card */}
          <div className="bg-white rounded-3xl border-2 border-amber-200/80 p-5 shadow-xs flex-1">
            <div className="flex items-center gap-2 text-amber-800 mb-2.5">
              <Info className="w-5 h-5 text-amber-600" />
              <h3 className="font-heading font-bold text-lg">2. Sınıf Geometri Kuralı</h3>
            </div>
            
            <p className="text-slate-700 text-sm leading-relaxed font-medium">
              {currentShape.childFriendlyRule}
            </p>

            {currentShape.specialNote && (
              <div className="mt-3.5 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold leading-normal">
                {currentShape.specialNote}
              </div>
            )}

            {/* Visual Glossary: Kenar & Köşe */}
            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <div className="flex items-center gap-1.5 text-blue-800 font-heading font-bold text-xs">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>KENAR Nedir?</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  Şekli sınırlayan her bir düz çizgiye <strong className="text-blue-700">kenar</strong> denir.
                </p>
              </div>

              <div className="p-2.5 rounded-2xl bg-purple-50/70 border border-purple-200">
                <div className="flex items-center gap-1.5 text-purple-800 font-heading font-bold text-xs">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span>KÖŞE Nedir?</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  İki kenarın birleştiği sivri uç noktaya <strong className="text-purple-700">köşe</strong> denir.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Shape Comparison Feature */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl border border-amber-200 p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                <CircleDot className="w-4 h-4 text-orange-500" />
                Önemli Karşılaştırma
              </span>
              <span className="text-[11px] font-bold bg-white px-2 py-0.5 rounded-full text-orange-700 border border-orange-200">
                2. Sınıf İpucu
              </span>
            </div>

            {currentShape.id === 'kare' || currentShape.id === 'dikdortgen' ? (
              <div className="mt-2.5 space-y-2">
                <p className="text-xs font-bold text-slate-800">
                  Kare ile Dikdörtgen Arasındaki Fark Nedir?
                </p>
                <div className="text-xs text-slate-700 space-y-1.5">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>Kare:</strong> 4 kenarının boyu da birbirine tamamen EŞİTTİR.</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Dikdörtgen:</strong> Karşılıklı kenarları eşittir (2 uzun, 2 kısa kenar).</span>
                  </div>
                </div>
              </div>
            ) : currentShape.id === 'cember' ? (
              <div className="mt-2.5 space-y-2">
                <p className="text-xs font-bold text-slate-800">
                  Çember ile Daire Arasındaki Fark Nedir?
                </p>
                <div className="text-xs text-slate-700 space-y-1.5">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span><strong>Çember:</strong> İçi boştur (Simit, hulahop, yüzük gibi).</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span><strong>Daire:</strong> İçi doludur (Madeni para, duvar saati gibi).</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-2.5 space-y-2">
                <p className="text-xs font-bold text-slate-800">
                  Üçgen Neden Özeldir?
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  En az kenara ve köşeye sahip geometrik şekildir. 3 kenardan daha az kenarla kapalı bir şekil yapılamaz!
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
