import { useState } from 'react';
import { ActiveTab } from '../types';
import { 
  Shapes, 
  Trophy, 
  Sparkles, 
  Grid3X3, 
  GraduationCap, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize,
  Speech
} from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, isVoiceEnabled, setVoiceEnabled, playPop } from '../utils/audio';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [sound, setSound] = useState(isSoundEnabled());
  const [voice, setVoice] = useState(isVoiceEnabled());
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    setSoundEnabled(next);
    if (next) playPop();
  };

  const toggleVoice = () => {
    const next = !voice;
    setVoice(next);
    setVoiceEnabled(next);
    playPop();
  };

  const toggleFullscreen = () => {
    playPop();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const navItems = [
    { id: 'explore' as ActiveTab, label: 'Şekil Laboratuvarı', icon: Shapes, color: 'text-amber-600 bg-amber-100/80 border-amber-300' },
    { id: 'quiz' as ActiveTab, label: 'Sınıf Yarışması', icon: Trophy, color: 'text-purple-600 bg-purple-100/80 border-purple-300' },
    { id: 'count_game' as ActiveTab, label: 'Köşe & Kenar Saymaca', icon: Sparkles, color: 'text-emerald-600 bg-emerald-100/80 border-emerald-300' },
    { id: 'geoboard' as ActiveTab, label: 'Sihirli Geoboard', icon: Grid3X3, color: 'text-blue-600 bg-blue-100/80 border-blue-300' },
    { id: 'teacher_guide' as ActiveTab, label: 'Öğretmen Rehberi', icon: GraduationCap, color: 'text-rose-600 bg-rose-100/80 border-rose-300' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo and Grade Badge */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-md shadow-amber-300/40">
              <Shapes className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-xl sm:text-2xl text-slate-800 tracking-tight">
                  Geometrik Şekiller
                </span>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-amber-400/90 text-amber-950 shadow-xs">
                  2. Sınıf
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 hidden sm:block">
                Kenarlar, Köşeler, Günlük Hayat & Eğlenceli Sınıf Oyunları
              </p>
            </div>
          </div>

          {/* Navigation Pills */}
          <nav className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1 scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => {
                    playPop();
                    setActiveTab(item.id);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 border ${
                    isActive
                      ? `${item.color} shadow-sm scale-105 ring-2 ring-amber-300/40`
                      : 'text-slate-600 bg-slate-50/80 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? '' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Utility Tools: Sound, Voice, Fullscreen */}
          <div className="flex items-center gap-2">
            <button
              id="toggle-voice-btn"
              onClick={toggleVoice}
              title={voice ? 'Sesli Okuma Açık (Türkçe)' : 'Sesli Okuma Kapalı'}
              aria-label="Sesli Okuma"
              className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                voice
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs'
                  : 'bg-slate-100 border-slate-300 text-slate-400'
              }`}
            >
              <Speech className="w-4 h-4" />
              <span className="hidden lg:inline">{voice ? 'Sesli Oku' : 'Sessiz'}</span>
            </button>

            <button
              id="toggle-sound-btn"
              onClick={toggleSound}
              title={sound ? 'Oyun Sesleri Açık' : 'Oyun Sesleri Kapalı'}
              aria-label="Ses Efektleri"
              className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                sound
                  ? 'bg-amber-50 border-amber-300 text-amber-700 shadow-xs'
                  : 'bg-slate-100 border-slate-300 text-slate-400'
              }`}
            >
              {sound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              id="toggle-fullscreen-btn"
              onClick={toggleFullscreen}
              title="Akıllı Tahta / Tam Ekran Modu"
              aria-label="Tam Ekran Modu"
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-all"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
