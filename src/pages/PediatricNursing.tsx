import { motion } from 'motion/react';
import { School, Microscope, Mail, FileText, Share2, Stethoscope, Baby, Globe, Users } from 'lucide-react';

export default function PediatricNursing() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden clinical-gradient text-white min-h-[500px] flex items-center">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed-dim rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-on-primary-container rounded-full blur-[80px]"></div>
        </div>
        <div className="container mx-auto px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="inline-block py-1 px-3 bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim rounded text-xs font-bold tracking-widest uppercase">FACULTY OF NURSING</div>
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight leading-[1.1]">قسم تمريض الأطفال</h1>
            <p className="text-lg md:text-xl text-on-primary-container font-light leading-relaxed max-w-xl">نلتزم بإعداد ممرضين متخصصين يتمتعون بالدقة السريرية والتعاطف الإنساني لتقديم أرقى مستويات الرعاية الصحية للأطفال وحديثي الولادة.</p>
            <div className="flex gap-4 pt-4">
              <button className="bg-tertiary-fixed-dim text-primary px-8 py-3.5 rounded-md font-bold hover:bg-white transition-colors">تصفح المناهج</button>
              <button className="border border-white/20 hover:bg-white/10 px-8 py-3.5 rounded-md font-bold transition-all">الأبحاث العلمية</button>
            </div>
          </motion.div>
          <div className="relative hidden md:block">
            <img 
              className="w-full h-auto drop-shadow-2xl translate-y-12 scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZaO8RCnwS64o0X2XpQZMBfuLttr2hn3T34qkLZBtWFQRbqCQs04HffSUpLe8ddfuTtg8H7G0I3HD9eMOenpyRL4o8uYnswMCkQfIxn8U0osb7DDoptUzEib0Ro1t_yRgDkppu9HWxr0lck0H6yQ4QTutT6cLobV4BQm7-U6IEOiMM3vw7Lq-SwZGO2IY2CNZ3YhedUyGUdlpK7KP1jEDszAQSx4x4a8QhZ20sVvPPWDo8nZx6niX6zX9Y674or9FvwRqiuj3L00w" 
              alt="Pediatric Nurse"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-8">
          <div className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-tertiary-fixed-dim font-bold text-sm tracking-widest block">عن القسم</span>
                <h2 className="text-4xl font-headline font-bold text-primary leading-tight">الريادة في تعليم تمريض الطفولة</h2>
              </div>
              <div className="space-y-6 text-on-surface/80 text-lg leading-[1.8]">
                <p>يركز قسم تمريض الأطفال على تزويد الطلاب بالمعرفة المتقدمة والمهارات السريرية اللازمة للتعامل مع الاحتياجات الصحية المتنوعة للأطفال، بدءاً من مرحلة ما بعد الولادة وحتى المراهقة. نؤمن بأن التمريض ليس مجرد علم، بل هو فن يتطلب فهم السلوك النفسي للطفل والتعامل مع الأسرة كوحدة متكاملة.</p>
                <p>تعتمد فلسفتنا التعليمية على "النموذج السريري التحريري"، حيث ندمج بين النظريات الأكاديمية الرصينة والتطبيقات العملية في أرقى المستشفيات التعليمية، مما يضمن تخرج كوادر قادرة على مواجهة تحديات الرعاية الصحية المعاصرة.</p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm">
                  <School className="text-tertiary-fixed-dim w-8 h-8 mb-4" />
                  <h4 className="font-bold text-primary mb-2">اعتماد دولي</h4>
                  <p className="text-sm">برامج تعليمية معتمدة وفقاً للمعايير العالمية لسلامة المرضى الصغار.</p>
                </div>
                <div className="p-6 bg-surface-container-lowest rounded-xl shadow-sm">
                  <Microscope className="text-tertiary-fixed-dim w-8 h-8 mb-4" />
                  <h4 className="font-bold text-primary mb-2">مختبرات محاكاة</h4>
                  <p className="text-sm">تدريب عملي باستخدام أحدث نماذج المحاكاة الطبية عالية الدقة.</p>
                </div>
              </div>
            </div>
            {/* Head of Department */}
            <div className="md:col-span-5">
              <div className="sticky top-32">
                <div className="bg-surface-container-lowest p-8 rounded-xl relative overflow-hidden shadow-lg">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-surface-container-high rounded-full -mr-16 -mt-16 opacity-40"></div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-48 h-48 rounded-xl overflow-hidden mb-8 transform -rotate-3 ring-8 ring-surface-container-low shadow-xl">
                      <img 
                        className="w-full h-full object-cover" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzdhRvRGAjk4txvzA6Yxa2glNsoBQzapw3VlET4eoxwqkJ-KXR9f5pOfZQxtnuVkUVEJNvMgvOPf6YK9z_0PwUrtWfeF4rOluIWFgiRvSF0dbmbdPdAn74PntwdX0bIAB-MAadzRmWM_fOpvQ6Dts-BAXa9ZB1Gc8x9bLj1G5uJ4R5CS7DFieakVyPG9xAmavRaYl8rVgB8ywKLsgLw-pQ71tDxwHG5bqjAuVju0QJpD6L_XvxKdBViXFnc4dgMTz3dP_K-IflJ7Y" 
                        alt="Dr. Somaya"
                      />
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-primary">أ.د. سمية عبد العزيز</h3>
                    <p className="text-tertiary-fixed-dim font-bold mb-6">رئيسة قسم تمريض الأطفال</p>
                    <div className="w-full h-px bg-outline-variant/15 mb-6"></div>
                    <p className="text-on-surface-variant italic mb-8 leading-relaxed">
                      "رسالتنا هي بناء جيل من الممرضين الذين يجمعون بين المعرفة العلمية المبتكرة واللمسة الإنسانية الرقيقة، لضمان مستقبل صحي لكل طفل."
                    </p>
                    <div className="flex gap-4">
                      <button className="p-2 text-primary hover:text-tertiary-fixed-dim transition-colors"><Mail size={20} /></button>
                      <button className="p-2 text-primary hover:text-tertiary-fixed-dim transition-colors"><FileText size={20} /></button>
                      <button className="p-2 text-primary hover:text-tertiary-fixed-dim transition-colors"><Share2 size={20} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-8">
          <div className="mb-16 text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-4xl font-headline font-bold text-primary">محاور التميز الأكاديمي</h2>
            <p className="text-on-surface-variant">نقدم باقة متكاملة من الموارد التعليمية والتدريبية التي تضمن التفوق المهني لطلابنا.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6">
            <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest p-10 flex flex-col justify-between group cursor-pointer hover:bg-secondary-container transition-all duration-300 rounded-xl shadow-sm">
              <div>
                <Stethoscope className="w-12 h-12 text-tertiary-fixed-dim mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold text-primary mb-4">التدريب السريري المكثف</h3>
                <p className="text-on-surface-variant leading-relaxed">برنامج تدريبي متطور يشمل رعاية الأطفال في حالات الطوارئ، العناية المركزة لحديثي الولادة، والجراحة التخصصية تحت إشراف نخبة من الخبراء.</p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                <span>استكشف المزيد</span>
                <span className="material-symbols-outlined">arrow_back</span>
              </div>
            </div>
            <div className="md:col-span-2 bg-primary p-8 text-white rounded-xl flex items-center gap-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtiGXXbM5uTEMIiyyL-xOJjwEDnx4z8GWUzPDe0zYtBhnLCn7c8eC8imhq7aMqZLWlvFtl03M83ZRddh7TwFb3A9YjfC96mgMSUQKnP1aZjLjj7NDhOvKLoPAIYY4AH1CNyh9lmiBgLkgqwAqkCXAWT0OSZSFlm3irW55mQohH8N7ip7YL_t87TzOZA_p5h10zTiGSjT7EyMssyUc3cQ52LKp-eph2wjBeFV3peenZvrMuy7pfMnUmO4cnaoHxLJKSr0ZYN8_qpZ8" 
                  alt="Research"
                />
              </div>
              <div className="relative z-10 space-y-2">
                <h3 className="text-xl font-bold text-tertiary-fixed-dim">البحث العلمي</h3>
                <p className="text-on-primary-container text-sm">أكثر من 50 ورقة بحثية منشورة دولياً في مجال تمريض الأطفال خلال العام الماضي.</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5">
              <Users className="text-primary w-8 h-8 mb-4" />
              <h4 className="font-bold text-primary mb-2">دعم الطلاب</h4>
              <p className="text-xs text-on-surface-variant">خدمات إرشاد أكاديمي ونفسي متكاملة لضمان بيئة تعليمية محفزة.</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/5">
              <Globe className="text-primary w-8 h-8 mb-4" />
              <h4 className="font-bold text-primary mb-2">تبادل معرفي</h4>
              <p className="text-xs text-on-surface-variant">شراكات دولية مع كليات تمريض عالمية لتبادل الخبرات والكوادر.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
