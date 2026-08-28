import { useState } from 'react';
import { ShapeData } from '../types';
import { RealLifeExample } from '../types';
import { 
  Sparkles, 
  Lightbulb, 
  Volume2, 
  Search,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { playPop, playDing, speakText } from '../utils/audio';

interface RealLifeGalleryProps {
  currentShape: ShapeData;
}

export default function RealLifeGallery({ currentShape }: RealLifeGalleryProps) {
  const [activeItem, setActiveItem] = useState<RealLifeExample | null>(null);
  const [highlightedShapeOverlay, setHighlightedShapeOverlay] = useState<string | null>(null);

  const handleInspect = (item: RealLifeExample) => {
    playPop();
    setActiveItem(item);
    setHighlightedShapeOverlay(item.id);
  };

  const handleSpeak = (item: RealLifeExample) => {
    playDing(620);
    const text = `${item.name}. ${item.description} ${item.funFact}`;
    speakText(text);
  };

  return (
    <section className="bg-white rounded-3xl border-2 border-amber-200/80 p-5 sm:p-7 shadow-xs">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-amber-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Search className="w-4 h-4" />
            </div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
              Günlük Hayatta {currentShape.name} Örnekleri
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Çevremize, evimize ve sınıfımıza baktığımızda bu şekli nerelerde görürüz?
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>6 Günlük Nesne</span>
          </span>
        </div>
      </div>

      {/* Grid of Real Life Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {currentShape.realLifeExamples.map((item) => {
          const isSelected = activeItem?.id === item.id;

          return (
            <div
              key={item.id}
              id={`real-life-card-${item.id}`}
              onClick={() => handleInspect(item)}
              className={`cursor-pointer group relative rounded-2xl border-2 p-4 transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'border-amber-400 bg-amber-50/50 shadow-md ring-2 ring-amber-300/60 scale-[1.02]'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-amber-50/30 hover:border-amber-300'
              }`}
            >
              <div>
                {/* Category & Voice Button */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                    {item.category}
                  </span>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(item);
                    }}
                    title="Sesli Dinle"
                    aria-label={`${item.name} sesli dinle`}
                    className="p-1.5 rounded-lg bg-white hover:bg-amber-100 text-slate-400 hover:text-amber-700 transition-all border border-slate-200 hover:border-amber-300"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Big Emoji and Name */}
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="text-4xl filter drop-shadow-sm group-hover:scale-110 transition-transform">
                    {item.emoji}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-slate-800 group-hover:text-amber-900 transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-[11px] font-bold text-amber-700">
                      {item.shapeHint}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              {/* Fun Fact Pill */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-start gap-1.5 text-[11px] text-slate-600 bg-white/80 p-2 rounded-xl border border-slate-100">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span className="font-medium leading-snug">{item.funFact}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Classroom Scavenger Hunt Prompt Box */}
      <div className="mt-6 p-4 rounded-2xl bg-radial from-amber-50 to-orange-50/60 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center shrink-0 shadow-xs">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-heading font-bold text-sm text-amber-950">
              Sınıfta Şekil Avı Görevi! 🎒
            </h5>
            <p className="text-xs text-amber-800 font-medium mt-0.5">
              Şimdi sınıfta veya odanda gözlerini gezdir! <strong>{currentShape.name}</strong> şeklinde başka hangi nesneleri görüyorsun? Parmak kaldırıp arkadaşlarına söyle!
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            playDing(700);
            speakText(`Şimdi sınıfta gözlerini gezdir! ${currentShape.name} şeklinde başka neler var? Öğretmenine veya arkadaşlarına söyle!`);
          }}
          className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold shrink-0 transition-all shadow-xs"
        >
          Görevi Sesli Dinle 🔊
        </button>
      </div>

    </section>
  );
}
