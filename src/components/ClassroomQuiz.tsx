import { useState } from 'react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/shapesData';
import { QuizQuestion } from '../types';
import { 
  Trophy, 
  Users, 
  User, 
  HelpCircle, 
  Sparkles, 
  Volume2, 
  RotateCcw, 
  CheckCircle2, 
  XCircle,
  Lightbulb,
  ArrowRight,
  Medal,
  Award
} from 'lucide-react';
import { playPop, playDing, playCorrect, playIncorrect, playFanfare, speakText } from '../utils/audio';

type GameMode = 'single' | 'teams';

export default function ClassroomQuiz() {
  const [gameMode, setGameMode] = useState<GameMode>('single');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Single player score
  const [score, setScore] = useState(0);

  // Team competition scores
  const [teamTurn, setTeamTurn] = useState<'red' | 'blue'>('red');
  const [redScore, setRedScore] = useState(0);
  const [blueScore, setBlueScore] = useState(0);

  const [gameOver, setGameOver] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    setIsAnswered(true);

    const isCorrect = currentQ.options.find(o => o.id === optId)?.isCorrect;

    if (isCorrect) {
      playCorrect();
      // Confetti burst
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.6 },
      });

      if (gameMode === 'single') {
        setScore(prev => prev + 10);
      } else {
        if (teamTurn === 'red') {
          setRedScore(prev => prev + 10);
        } else {
          setBlueScore(prev => prev + 10);
        }
      }

      speakText(`Doğru cevap! ${currentQ.explanation}`);
    } else {
      playIncorrect();
      speakText(`Yanlış oldu. Doğru cevap: ${currentQ.explanation}`);
    }
  };

  const handleNextQuestion = () => {
    playPop();
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
      setShowHint(false);

      if (gameMode === 'teams') {
        setTeamTurn(prev => prev === 'red' ? 'blue' : 'red');
      }
    } else {
      playFanfare();
      setGameOver(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
      });
      speakText('Tebrikler! Sınıf yarışmasını tamamladınız!');
    }
  };

  const handleRestart = () => {
    playPop();
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setShowHint(false);
    setScore(0);
    setRedScore(0);
    setBlueScore(0);
    setTeamTurn('red');
    setGameOver(false);
  };

  const handleReadQuestion = () => {
    playDing(650);
    const optionsText = currentQ.options.map((o, idx) => `${idx + 1}. seçenek: ${o.text}`).join('. ');
    speakText(`Soru: ${currentQ.question}. Seçenekler: ${optionsText}`);
  };

  const handleToggleHint = () => {
    playDing(550);
    setShowHint(!showHint);
    if (!showHint) {
      speakText(`İpucu: ${currentQ.hint}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Mode Selector & Header Banner */}
      <div className="bg-white rounded-3xl border-2 border-purple-200 p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-500 text-white flex items-center justify-center shadow-xs">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
                Sınıf İçi Şekil Dedektifi Oyunu
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Akıllı tahtada tüm sınıf veya 2 takımla yarışma modu
              </p>
            </div>
          </div>
        </div>

        {/* Game Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200">
          <button
            id="quiz-mode-single"
            onClick={() => {
              playPop();
              setGameMode('single');
              handleRestart();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              gameMode === 'single'
                ? 'bg-white text-purple-700 shadow-xs border border-purple-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Tüm Sınıf</span>
          </button>

          <button
            id="quiz-mode-teams"
            onClick={() => {
              playPop();
              setGameMode('teams');
              handleRestart();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              gameMode === 'teams'
                ? 'bg-white text-purple-700 shadow-xs border border-purple-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Takım Yarışması</span>
          </button>
        </div>
      </div>

      {/* Scoreboard Bar */}
      {gameMode === 'single' ? (
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-4 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span className="font-heading font-bold text-sm sm:text-base">
              Soru {currentIndex + 1} / {QUIZ_QUESTIONS.length}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-purple-100 font-medium">Toplam Puan:</span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-xs rounded-xl font-heading font-bold text-lg text-amber-300 border border-white/20">
              {score} Puan
            </span>
          </div>
        </div>
      ) : (
        /* Two Teams Scoreboard (Red Team vs Blue Team) */
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Red Team */}
          <div className={`p-4 rounded-2xl border-2 transition-all ${
            teamTurn === 'red' && !gameOver
              ? 'bg-rose-50 border-rose-500 shadow-md ring-2 ring-rose-300/60 scale-[1.02]'
              : 'bg-white border-rose-200 opacity-80'
          }`}>
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-rose-800 flex items-center gap-1.5 text-sm sm:text-base">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block animate-pulse" />
                Kırmızı Takım
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-rose-100 text-rose-900 font-heading font-bold text-sm sm:text-base">
                {redScore} Puan
              </span>
            </div>
            {teamTurn === 'red' && !gameOver && (
              <p className="text-[11px] font-bold text-rose-600 mt-1.5">
                👉 Şimdi cevap sırası sizde!
              </p>
            )}
          </div>

          {/* Blue Team */}
          <div className={`p-4 rounded-2xl border-2 transition-all ${
            teamTurn === 'blue' && !gameOver
              ? 'bg-blue-50 border-blue-500 shadow-md ring-2 ring-blue-300/60 scale-[1.02]'
              : 'bg-white border-blue-200 opacity-80'
          }`}>
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-blue-800 flex items-center gap-1.5 text-sm sm:text-base">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block animate-pulse" />
                Mavi Takım
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 text-blue-900 font-heading font-bold text-sm sm:text-base">
                {blueScore} Puan
              </span>
            </div>
            {teamTurn === 'blue' && !gameOver && (
              <p className="text-[11px] font-bold text-blue-600 mt-1.5">
                👉 Şimdi cevap sırası sizde!
              </p>
            )}
          </div>
        </div>
      )}

      {/* Main Question Card or Game Over Card */}
      {!gameOver ? (
        <div className="bg-white rounded-3xl border-2 border-slate-200/90 p-5 sm:p-7 shadow-xs space-y-6">
          
          {/* Question Text & Voice Button */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">
                Dedektif Sorusu #{currentIndex + 1}
              </span>
              
              <div className="flex items-center gap-2">
                <button
                  id="quiz-hint-btn"
                  onClick={handleToggleHint}
                  className="px-2.5 py-1 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold flex items-center gap-1 transition-all"
                  title="İpucu Al"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                  <span>{showHint ? 'İpucunu Gizle' : 'İpucu Ver'}</span>
                </button>

                <button
                  id="quiz-read-btn"
                  onClick={handleReadQuestion}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-700 border border-slate-200 transition-all"
                  title="Soruyu Sesli Oku"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="font-heading font-bold text-lg sm:text-2xl text-slate-800 leading-snug">
              {currentQ.question}
            </h3>

            {/* Hint Box */}
            {showHint && (
              <div className="p-3 bg-amber-50/90 border border-amber-200 rounded-2xl text-xs sm:text-sm text-amber-900 font-medium flex items-center gap-2 animate-fade-in">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                <span><strong>İpucu:</strong> {currentQ.hint}</span>
              </div>
            )}
          </div>

          {/* Options Grid (Large touch friendly targets) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQ.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-purple-50 hover:border-purple-300';

              if (isAnswered) {
                if (option.isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-md ring-2 ring-emerald-300';
                } else if (isSelected && !option.isCorrect) {
                  btnStyle = 'bg-rose-50 border-rose-400 text-rose-900 line-through opacity-70';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-50';
                }
              }

              return (
                <button
                  key={option.id}
                  id={`quiz-option-${option.id}`}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(option.id)}
                  className={`p-4 rounded-2xl border-2 text-left font-heading font-bold text-base transition-all flex items-center justify-between gap-3 shadow-xs ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    {option.emoji && (
                      <span className="text-2xl shrink-0">{option.emoji}</span>
                    )}
                    <span className="leading-snug">{option.text}</span>
                  </div>

                  {isAnswered && (
                    <div>
                      {option.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      ) : isSelected ? (
                        <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                      ) : null}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation and Next Button Bar */}
          {isAnswered && (
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-200 flex-1">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{currentQ.explanation}</span>
              </div>

              <button
                id="quiz-next-btn"
                onClick={handleNextQuestion}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-heading font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-purple-200 transition-all"
              >
                <span>{currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Sıradaki Soru' : 'Sonucu Gör'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* Game Over Celebration Screen */
        <div className="bg-white rounded-3xl border-2 border-purple-300 p-7 sm:p-10 text-center shadow-lg space-y-6">
          <div className="w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-300 text-amber-600 mx-auto flex items-center justify-center shadow-inner">
            <Medal className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800">
              🎉 Harikasınız! Yarışma Tamamlandı!
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Tüm 2. sınıf geometrik şekiller sorularını başarıyla cevapladınız. Artık hepiniz birer Şekil Dedektifisiniz!
            </p>
          </div>

          {/* Results Display */}
          {gameMode === 'single' ? (
            <div className="inline-block p-4 rounded-2xl bg-purple-50 border border-purple-200">
              <span className="text-xs text-purple-700 font-bold block mb-1">Toplam Sınıf Puanı</span>
              <span className="font-heading font-extrabold text-4xl text-purple-900">
                {score} / {QUIZ_QUESTIONS.length * 10}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                <span className="text-xs font-bold text-rose-700 block">Kırmızı Takım</span>
                <span className="font-heading font-bold text-3xl text-rose-900">{redScore}</span>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                <span className="text-xs font-bold text-blue-700 block">Mavi Takım</span>
                <span className="font-heading font-bold text-3xl text-blue-900">{blueScore}</span>
              </div>
              <div className="col-span-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs font-bold text-amber-900">
                {redScore > blueScore ? '🏆 Kırmızı Takım Kazandı!' : blueScore > redScore ? '🏆 Mavi Takım Kazandı!' : '🤝 Harika Bir Beraberlik! Her İki Takım da Kazandı!'}
              </div>
            </div>
          )}

          <div>
            <button
              id="quiz-restart-btn"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-heading font-bold text-base shadow-md transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Yeniden Oyna</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
