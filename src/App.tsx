import { useState } from 'react';
import { ActiveTab, ShapeType } from './types';
import { SHAPES_DATA } from './data/shapesData';
import Navbar from './components/Navbar';
import ShapeViewer from './components/ShapeViewer';
import RealLifeGallery from './components/RealLifeGallery';
import ClassroomQuiz from './components/ClassroomQuiz';
import ShapeCounterGame from './components/ShapeCounterGame';
import GeoboardGame from './components/GeoboardGame';
import TeacherGuideModal from './components/TeacherGuideModal';
import { 
  Sparkles, 
  BookOpen, 
  HelpCircle, 
  Heart,
  Shapes
} from 'lucide-react';
import { playPop } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  const [currentShapeId, setCurrentShapeId] = useState<ShapeType>('ucgen');

  const currentShape = SHAPES_DATA.find((s) => s.id === currentShapeId) || SHAPES_DATA[0];

  return (
    <div className="min-h-screen flex flex-col bg-radial from-amber-50/50 via-slate-50 to-orange-50/30 text-slate-800 selection:bg-amber-200">
      
      {/* Top Navigation Bar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {activeTab === 'explore' && (
          <div className="space-y-8 animate-fade-in">
            {/* Shape Stage: Colored Edges, Glowing Vertices & Interactive Rules */}
            <ShapeViewer 
              currentShape={currentShape} 
              onSelectShape={(id) => setCurrentShapeId(id)} 
            />

            {/* Real Life Everyday Examples Showcase */}
            <RealLifeGallery currentShape={currentShape} />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="animate-fade-in">
            <ClassroomQuiz />
          </div>
        )}

        {activeTab === 'count_game' && (
          <div className="animate-fade-in">
            <ShapeCounterGame />
          </div>
        )}

        {activeTab === 'geoboard' && (
          <div className="animate-fade-in">
            <GeoboardGame />
          </div>
        )}

        {activeTab === 'teacher_guide' && (
          <div className="animate-fade-in">
            <TeacherGuideModal />
          </div>
        )}

      </main>

      {/* Classroom Footer */}
      <footer className="mt-auto border-t border-amber-200/80 bg-white/80 py-5 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-amber-400 text-white flex items-center justify-center font-bold text-[10px]">
              2
            </div>
            <span>İlkokul 2. Sınıf Matematik Dersi • Geometrik Şekiller ve Cisimler</span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <button 
              onClick={() => {
                playPop();
                setActiveTab('teacher_guide');
              }}
              className="hover:text-amber-800 font-semibold underline decoration-amber-300 underline-offset-4 transition-colors"
            >
              Öğretmen Etkinlik Planları
            </button>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500">
              Kenarlar & Köşeler Renkli Gösterim
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
