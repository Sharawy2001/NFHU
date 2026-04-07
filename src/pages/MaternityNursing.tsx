import { motion } from 'motion/react';
import { Baby, Microscope, Heart, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function MaternityNursing() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[716px] flex items-center overflow-hidden bg-gradient-to-br from-primary to-primary-container text-white">
        <div className="container mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="inline-block text-tertiary-fixed-dim font-bold tracking-widest text-sm uppercase">قسم تمريض النساء والتوليد</span>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight tracking-tighter">
              رعاية الأمومة <br/>بمنظور أكاديمي متطور
            </h1>
            <p className="text-lg text-on-primary-container max-w-xl leading-relaxed">
              نلتزم في قسم تمريض النساء والتوليد بإعداد كوادر تمريضية متخصصة تجمع بين المهارة الإكلينيكية الدقيقة والقيم الأخلاقية السامية، لتقديم أفضل رعاية صحية للمرأة والطفل.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-tertiary-fixed-dim text-primary px-8 py-4 rounded-md font-bold hover:brightness-110 transition-all flex items-center gap-2">
                استكشاف المناهج
                <ArrowLeft size={20} />
              </button>
            </div>
          </motion.div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-4 bg-tertiary-fixed-dim/10 blur-3xl rounded-full"></div>
            <img 
              className="relative rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 object-cover w-full h-[500px]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGEmcq-5H1Uy2_Fs9KS_Hd3_jQAQVoeofkHXr2GnchFEg4H589XUQGNSM0YIcJr_2bK8QO_AvHCj2HKv2HA9D5i74WgVOqJakMeyWFMVRfdNROFs81tdYp2YU-0CHpG0TRdKSxhMyc6fp7OdPsXVKFpXBWH0tDQuF5Z2xDSzGcFIOIEHJswqQvrZd6U3kliqY8Us2XBCSju2vx4JqPRmv-bjpAHsI3xECUSd-SdXEzouEQJ2eiB9nOE156jUslpSTLzp2KYMWuHlA" 
              alt="Maternity Nurse"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-surface" style={{ clipPath: 'polygon(100% 0, 0% 100%, 100% 100%)' }}></div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">عن القسم والأهداف الإستراتيجية</h2>
            <div className="w-24 h-1 bg-tertiary-fixed-dim mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-surface-container-lowest p-10 rounded-xl shadow-sm border-r-4 border-tertiary-fixed-dim flex flex-col justify-center">
              <ShieldCheck className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4">رؤية القسم</h3>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                يسعى القسم إلى التميز والريادة على المستوى المحلي والإقليمي في مجال تعليم تمريض النساء والتوليد، من خلال تقديم برامج تعليمية متطورة تواكب المعايير العالمية وتساهم في تحسين مخرجات الرعاية الصحية للمرأة في جميع مراحل حياتها.
              </p>
            </div>
            <div className="md:col-span-5 bg-primary p-10 rounded-xl text-white flex flex-col justify-between">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold font-headline text-tertiary-fixed-dim">98%</span>
                  <p className="text-sm opacity-80">نسبة توظيف الخريجين في المؤسسات الطبية الكبرى</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold font-headline text-tertiary-fixed-dim">15+</span>
                  <p className="text-sm opacity-80">شراكة إكلينيكية مع مستشفيات تخصصية</p>
                </div>
              </div>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-bold">التميز الأكاديمي</p>
                <p className="text-xs opacity-60">معتمد من الهيئة القومية لضمان جودة التعليم</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:bg-secondary-container shadow-sm">
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center rounded-lg mb-6 group-hover:bg-primary transition-colors">
                <Heart className="text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">رعاية ما قبل الولادة</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">دراسة متعمقة للتغيرات الفسيولوجية والنفسية، والكشف المبكر عن المخاطر المحتملة خلال فترة الحمل.</p>
            </div>
            <div className="group bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:bg-secondary-container shadow-sm">
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center rounded-lg mb-6 group-hover:bg-primary transition-colors">
                <Baby className="text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">تمريض حديثي الولادة</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">التركيز على العناية المركزة لحديثي الولادة (NICU) والتعامل مع حالات الأطفال المبتسرين.</p>
            </div>
            <div className="group bg-surface-container-lowest p-8 rounded-xl transition-all duration-300 hover:bg-secondary-container shadow-sm">
              <div className="w-12 h-12 bg-primary-container/10 flex items-center justify-center rounded-lg mb-6 group-hover:bg-primary transition-colors">
                <Microscope className="text-primary group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">صحة المجتمع والمرأة</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">برامج توعية شاملة وتدريب ميداني في مراكز الرعاية الصحية الأولية لخدمة المجتمع.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
