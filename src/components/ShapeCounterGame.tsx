import { useState } from 'react';
import confetti from 'canvas-confetti';
import { SHAPES_DATA } from '../data/shapesData';
import { ShapeType, ShapeData } from '../types';
import { 
  Sparkles, 
  CheckCircle2, 
  RotateCcw, 
  ArrowRight, 
  Volume2,
  Hand,
  Trophy
} from 'lucide-react';
import { playPop, playDing, playCorrect, playFanfare, speakText } from '../utils/audio';

export default function ShapeCounterGame() {
  const [currentShapeIdx, setCurrentShapeIdx] = useState(0);
  const [phase, setPhase] = useState<'vertices' | 'edges' | 'complete'>('vertices');
  const [countedVertices, setCountedVertices] = useState<number[]>([]);
  const [countedEdges, setCountedEdges] = useState<number[]>([]);
  const [circleAnswered, setCircleAnswered] = useState<boolean | null>(null);

  const shape: ShapeData = SHAPES_DATA[currentShapeIdx];

  const handleVertexClick = (vId: number) => {
    if (phase !== 'vertices' || countedVertices.includes(vId)) return;

    const next = [...countedVertices, vId];
    setCountedVertices(next);
    playPop(1 + next.length * 0.25);
    speakText(`${next.length}. Köşe!`);

    if (next.length === shape.vertexCount) {
      playCorrect();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
      speakText(`Harika! Tüm ${shape.vertexCount} köşeyi buldun. Şimdi kenarlara dokunalım!`);
      setTimeout(() => {
        setPhase('edges');
      }, 900);
    }
  };

  const handleEdgeClick = (eId: number) => {
    if (phase !== 'edges' || countedEdges.includes(eId)) return;

    const next = [...countedEdges, eId];
    setCountedEdges(next);
    playDing(500 + next.length * 80);
    speakText(`${next.length}. Kenar!`);

    if (next.length === shape.edgeCount) {
      playFanfare();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.5 },
      });
      setPhase('complete');
      speakText(`Mükemmel! ${shape.name} şeklinin ${shape.edgeCount} kenarını ve ${shape.vertexCount} köşesini başarıyla tamamladın!`);
    }
  };

  const handleCircleAnswer = (correct: boolean) => {
    if (correct) {
      playCorrect();
      setCircleAnswered(true);
      setPhase('complete');
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 },
      });
      speakText('Tebrikler! Doğru bildin! Çember ve dairenin köşesi ve kenarı yoktur, 0 tanedir!');
    } else {
      playPop(0.8);
      setCircleAnswered(false);
      speakText('Tekrar düşün! Çember yuvarlaktır, sivri bir köşesi veya düz bir kenarı yoktur!');
    }
  };

  const handleNextShape = () => {
    playPop();
    const nextIdx = (currentShapeIdx + 1) % SHAPES_DATA.length;
    setCurrentShapeIdx(nextIdx);
    setPhase('vertices');
    setCountedVertices([]);
    setCountedEdges([]);
    setCircleAnswered(null);
  };

  const handleResetShape = () => {
    playPop();
    setPhase('vertices');
    setCountedVertices([]);
    setCountedEdges([]);
    setCircleAnswered(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Instructions Bar */}
      <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-xs">
              <Hand className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
                Köşe & Kenar Saymaca Görevi
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Ekrana dokunarak köşeleri ve kenarları sırayla say ve keşfet!
              </p>
            </div>
          </div>
        </div>

        {/* Shape Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
          {SHAPES_DATA.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                playPop();
                setCurrentShapeIdx(idx);
                setPhase('vertices');
                setCountedVertices([]);
                setCountedEdges([]);
                setCircleAnswered(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                idx === currentShapeIdx
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Task Status Banner */}
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <h3 className="font-heading font-bold text-emerald-950 text-base">
              {shape.id === 'cember'
                ? 'Çember ve Daire Görevi'
                : phase === 'vertices'
                ? `1. Adım: ${shape.name} Şeklinin KÖŞELERİNE Dokun!`
                : phase === 'edges'
                ? `2. Adım: Şimdi KENARLARINA Dokunarak Boya!`
                : `Tebrikler! ${shape.name} Başarıyla Tamamlandı!`}
            </h3>
            <p className="text-xs text-emerald-800 font-medium mt-0.5">
              {shape.id === 'cember'
                ? 'Köşe ve kenar sayısını tahmin et!'
                : phase === 'vertices'
                ? `Bulunan Köşeler: ${countedVertices.length} / ${shape.vertexCount}`
                : phase === 'edges'
                ? `Boyanan Kenarlar: ${countedEdges.length} / ${shape.edgeCount}`
                : `Toplam: ${shape.edgeCount} Kenar ve ${shape.vertexCount} Köşe`}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            playDing(600);
            if (shape.id === 'cember') {
              speakText('Çemberin ve dairenin köşesi ve kenarı var mıdır? Aşağıdaki seçeneklerden birini seç!');
            } else if (phase === 'vertices') {
              speakText(`Şeklin köşelerine tek tek dokunarak say. Şu ana kadar ${countedVertices.length} köşe buldun.`);
            } else if (phase === 'edges') {
              speakText(`Şimdi kenarlara tek tek dokunarak boya. Şu ana kadar ${countedEdges.length} kenar buldun.`);
            } else {
              speakText(`Harika bir iş çıkardın!`);
            }
          }}
          className="p-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold transition-all shadow-xs"
          title="Talimatı Sesli Dinle"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Main Interactive Stage */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-xs relative flex flex-col items-center justify-center min-h-[380px]">
        
        {shape.id === 'cember' ? (
          /* Special interaction for Circle */
          <div className="flex flex-col items-center text-center max-w-md space-y-6">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx="90" cy="90" r="75" fill="#fda4af" stroke="#e11d48" strokeWidth="8" />
            </svg>

            <div className="space-y-3">
              <h4 className="font-heading font-bold text-lg text-slate-800">
                Bu Çember/Daire şeklinin sence kaç köşesi ve kenarı vardır?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => handleCircleAnswer(true)}
                  className="p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-400 text-emerald-900 font-heading font-bold text-sm transition-all shadow-xs"
                >
                  0 Köşe, 0 Kenar (YOKTUR!) ✅
                </button>

                <button
                  onClick={() => handleCircleAnswer(false)}
                  className="p-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-300 text-rose-900 font-heading font-bold text-sm transition-all shadow-xs"
                >
                  4 Köşesi Vardır ❌
                </button>
              </div>

              {circleAnswered === true && (
                <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs">
                  👏 Harika! Çember ve daire yuvarlaktır, sivri köşeleri veya düz kenarları bulunmaz!
                </div>
              )}
              {circleAnswered === false && (
                <div className="p-3 rounded-2xl bg-rose-100 text-rose-900 font-bold text-xs">
                  Bir daha düşün! Şekilde hiç sivri uç veya köşe görüyor musun?
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Polygons: Touch & Count SVG */
          <div className="w-full max-w-lg aspect-[4/3] relative flex items-center justify-center">
            <svg viewBox={shape.svgViewBox} className="w-full h-full select-none">
              
              {/* Fill shape body */}
              {shape.polygonPoints && (
                <polygon
                  points={shape.polygonPoints}
                  fill="#f1f5f9"
                  stroke="none"
                />
              )}

              {/* Edges */}
              {shape.edges.map((edge) => {
                const fromV = shape.vertices.find(v => v.id === edge.from)!;
                const toV = shape.vertices.find(v => v.id === edge.to)!;
                const isCounted = countedEdges.includes(edge.id);
                const isClickable = phase === 'edges' && !isCounted;

                const midX = (fromV.x + toV.x) / 2;
                const midY = (fromV.y + toV.y) / 2;

                return (
                  <g
                    key={`count-edge-${edge.id}`}
                    className={`${isClickable ? 'cursor-pointer' : ''}`}
                    onClick={() => handleEdgeClick(edge.id)}
                  >
                    {/* Generous touch buffer */}
                    <line
                      x1={fromV.x}
                      y1={fromV.y}
                      x2={toV.x}
                      y2={toV.y}
                      stroke="transparent"
                      strokeWidth="36"
                      strokeLinecap="round"
                    />

                    {/* Edge line */}
                    <line
                      x1={fromV.x}
                      y1={fromV.y}
                      x2={toV.x}
                      y2={toV.y}
                      stroke={isCounted ? edge.color : '#cbd5e1'}
                      strokeWidth={isCounted ? 12 : 6}
                      strokeDasharray={isCounted ? undefined : '8,6'}
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />

                    {/* Badge if counted */}
                    {isCounted && (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <circle r="14" fill="#ffffff" stroke={edge.color} strokeWidth="3" />
                        <text
                          textAnchor="middle"
                          dy="4"
                          fill={edge.color}
                          fontSize="11"
                          fontWeight="bold"
                        >
                          {countedEdges.indexOf(edge.id) + 1}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Vertices */}
              {shape.vertices.map((vertex) => {
                const isCounted = countedVertices.includes(vertex.id);
                const isClickable = phase === 'vertices' && !isCounted;

                return (
                  <g
                    key={`count-vert-${vertex.id}`}
                    className={`${isClickable ? 'cursor-pointer animate-pulse' : ''}`}
                    onClick={() => handleVertexClick(vertex.id)}
                  >
                    {/* Generous touch buffer */}
                    <circle
                      cx={vertex.x}
                      cy={vertex.y}
                      r="32"
                      fill="transparent"
                    />

                    {/* Outer glow ring if clickable */}
                    {isClickable && (
                      <circle
                        cx={vertex.x}
                        cy={vertex.y}
                        r="22"
                        fill="#fef08a"
                        stroke="#eab308"
                        strokeWidth="2"
                        strokeDasharray="4,3"
                      />
                    )}

                    {/* Vertex bead */}
                    <circle
                      cx={vertex.x}
                      cy={vertex.y}
                      r={isCounted ? 18 : 14}
                      fill={isCounted ? vertex.color : '#94a3b8'}
                      stroke="#ffffff"
                      strokeWidth="3.5"
                      className="transition-all duration-200"
                    />

                    {/* Number text */}
                    <text
                      x={vertex.x}
                      y={vertex.y}
                      textAnchor="middle"
                      dy="4"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      {isCounted ? countedVertices.indexOf(vertex.id) + 1 : '?'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {/* Complete Notification or Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleResetShape}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Baştan Başla</span>
          </button>

          <button
            onClick={handleNextShape}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm shadow-md transition-all"
          >
            <span>Sıradaki Şekle Geç</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
