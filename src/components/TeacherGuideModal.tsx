import { 
  GraduationCap, 
  Users, 
  Scissors, 
  Sparkles, 
  CheckCircle2, 
  BookOpen,
  Printer
} from 'lucide-react';
import { playPop, playDing } from '../utils/audio';

export default function TeacherGuideModal() {
  const handlePrint = () => {
    playPop();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border-2 border-rose-200 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
                2. Sınıf Öğretmen & Pedagoji Rehberi
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                MEB müfredatına uygun somut, kinestetik ve işbirlikli sınıf içi oyun fikirleri
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition-all shadow-xs"
        >
          <Printer className="w-4 h-4 text-rose-600" />
          <span>Sayfayı Yazdır / PDF</span>
        </button>
      </div>

      {/* Curriculum Goals Card */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 shadow-xs">
        <div className="flex items-center gap-2 text-amber-900 font-heading font-bold text-base mb-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          <span>MEB 2. Sınıf Matematik Dersi Kazanımları</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700 font-medium">
          <div className="p-3 bg-white/80 rounded-2xl border border-amber-200">
            <strong className="text-amber-900 block mb-1">M.2.2.1.1.</strong>
            Geometrik şekilleri kenar ve köşe sayılarına göre sınıflandırır ve adlandırır (Üçgen, kare, dikdörtgen ve çember).
          </div>
          <div className="p-3 bg-white/80 rounded-2xl border border-amber-200">
            <strong className="text-amber-900 block mb-1">M.2.2.1.2.</strong>
            Kare, dikdörtgen, üçgen ve çember modelleri oluşturur. Çemberin köşesi ve kenarı olmadığını fark eder.
          </div>
        </div>
      </div>

      {/* 3 Concrete Physical Classroom Game Plans */}
      <div className="space-y-4">
        
        {/* Game 1 */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 font-heading font-bold text-base">
              1
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-lg text-slate-800">
                  "Vücudumuzla Geometri": Kinestetik Drama Oyunu
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Tüm Sınıf / Hareketli
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                <strong>Nasıl Oynanır?</strong> Öğretmen sınıfa bir şekil adı söyler (örneğin: <em>"3 köşeli bir üçgen olun!"</em>). Öğrenciler 3'erli gruplara ayrılarak ellerini birleştirir.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-slate-700">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Köşeler:</strong> Çocukların el ele tutuştuğu birleşim noktaları.</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Kenarlar:</strong> Çocukların uzattığı düz kolları.</span>
                </div>
              </div>

              <p className="text-[11px] text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200 font-medium">
                💡 <strong>Pedagojik Fayda:</strong> Çocuklar soyut olan "köşe" ve "kenar" kavramını kendi bedenleriyle somutlaştırarak unutulmaz şekilde öğrenir.
              </p>
            </div>
          </div>
        </div>

        {/* Game 2 */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-heading font-bold text-base">
              2
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-lg text-slate-800">
                  "Pipet ve Oyun Hamuru" ile Şekil İnşa Atölyesi
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Masa Başı / Dokunsal
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                <strong>Gerekli Malzemeler:</strong> Renkli pipetler (veya çörek çubukları) ve küçük oyun hamuru topları.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-slate-700">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Pipetler:</strong> Kenarları temsil eder (Cetvelle kesilebilir).</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Hamur Yuvarlağı:</strong> Köşeleri temsil eder (Pipetler buraya batar).</span>
                </div>
              </div>

              <p className="text-[11px] text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200 font-medium">
                💡 <strong>Kritik Soru:</strong> <em>"Çocuklar, çember yapmak için pipet kullanabilir miyiz? Neden?"</em> (Pipet düzdür, çember ise yuvarlak eğridir!).
              </p>
            </div>
          </div>
        </div>

        {/* Game 3 */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 font-heading font-bold text-base">
              3
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-lg text-slate-800">
                  "Gizemli Torba": Dokun ve Köşeleri Say!
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                  Duyusal / Tahmin
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                İçi görünmeyen bir bez torbaya küp hediye kutusu, üçgen prizma ahşap blok, madeni para, silgi ve kitap konur. Bir öğrenci gözünü kapatıp elini torbaya sokar.
              </p>

              <p className="text-xs text-slate-600 font-medium">
                Öğrenci sesli sayar: <em>"1, 2, 3 sivri köşe hissediyorum... Bu bir üçgen!"</em> veya <em>"Hiç köşesi yok, elim kayıyor... Bu bir yuvarlak daire!"</em>
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
