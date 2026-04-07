import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ClipboardList, GraduationCap, ShieldCheck, Stethoscope, Baby, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[800px] flex items-center overflow-hidden hero-gradient">
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChvGwUcMS1G62eg5wlMV7l_x3kFJs0dX0aN2sYesUC5sDYQUKel9E9EXxdzpB-ZyjgkhtM5P8kL5pVmawhXLi0YPMMP8uE3bcRYVjMnBC3RwNOYsiNVDjb-YS1qUJs3BguQA84BKToCCYly_JlfkcCfu9GBQ2WVAZrBelugJmR27maif-ihSVown0zhTiEIiKqxlYHBo7Bw0xxlAe4E55TgoeSBpYpoNg-5neQsV81-rj53YfpESwZQuebplOl1vz7SA0F1ERVgfY')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="container mx-auto px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-right space-y-8"
          >
            <div className="inline-block px-4 py-1.5 bg-tertiary-fixed-dim text-on-tertiary-fixed text-xs font-bold rounded-full tracking-widest uppercase">
              FACULTY OF NURSING
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] font-headline">
              كلية التمريض - جامعة العاصمة: <br/>
              <span className="text-tertiary-fixed-dim">التميز في التعليم</span> والتدريب الطبي
            </h1>
            <p className="text-on-primary-container text-lg max-w-2xl leading-relaxed font-body">
              نلتزم بإعداد جيل من الكوادر التمريضية المؤهلة بأعلى المعايير العالمية، مجهزين بالمهارات العلمية والعملية اللازمة لقيادة قطاع الرعاية الصحية.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-4 bg-tertiary-fixed-dim text-on-tertiary-fixed font-bold rounded-lg shadow-xl shadow-black/10 hover:brightness-110 transition-all">
                استكشف البرامج الأكاديمية
              </button>
              <button className="px-8 py-4 border border-white/20 text-white font-bold rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                التقديم للعام الجديد
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-2">
              <img 
                alt="Student in Lab" 
                className="w-full h-auto" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVb0AV2HuOvezHdCH3xDJwaUUBJL_cgBoIXObzStVSffXolbyvTsw35xmNsrU3NOeeWVppmDDWDwfnl25oi1pV3rbtLl593Gz3cuODkBGk4m6D2QSYVJdZjJmNxj2u7azjSabGdSG2DgDCT47odfBN6nKYRG4VqG97DSJCzU-_59GaVdy27_s7DrYDrEgUnWMg-W2Te7J0mfiRkao486_lZ-c8gYFUXOQiqsyDhtxBXw76P1oSCIYsVQQfZwXrfnKUIMqYkc10h7w" 
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-amber-400/20 rounded-2xl -z-10 transform -rotate-2"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <div className="lg:col-span-1 border-r-4 border-amber-400 pr-8">
              <h2 className="text-3xl font-black text-primary mb-4 font-headline">عن الكلية</h2>
              <p className="text-on-surface-variant font-medium">رسالة التميز والابتكار في التدريب الإكلينيكي</p>
            </div>
            <div className="lg:col-span-2 space-y-8">
              <p className="text-xl text-on-surface leading-loose font-light">
                تأسست كلية التمريض بجامعة العاصمة الدولية لتكون منارة للبحث العلمي والتعليم الطبي في المنطقة. نؤمن بأن التمريض هو جوهر الرعاية الصحية، ولذلك نسخر أحدث التقنيات وأفضل الخبرات الأكاديمية لبناء شخصية الممرض المهني القادر على مواجهة تحديات المستقبل.
              </p>
              <div className="grid md:grid-cols-2 gap-8 pt-6">
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                  <ClipboardList className="w-10 h-10 text-amber-600 mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">رؤيتنا</h3>
                  <p className="text-on-surface-variant text-sm">أن نكون الوجهة الأولى للتعليم التمريضي في الشرق الأوسط من خلال الجودة والاعتماد العالمي.</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                  <GraduationCap className="w-10 h-10 text-amber-600 mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">رسالتنا</h3>
                  <p className="text-on-surface-variant text-sm">تخريج ممرضين ذوي كفاءة عالية يجمعون بين المعرفة العلمية والقيم الأخلاقية لخدمة المجتمع.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-24 bg-surface-container-low" id="departments">
        <div className="container mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-primary mb-4 font-headline">الأقسام العلمية</h2>
            <div className="w-24 h-1 bg-amber-400 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-6 lg:grid-cols-12 gap-6">
            {/* Dept 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest p-10 rounded-xl group hover:shadow-xl transition-all duration-300"
            >
              <Users className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold text-primary mb-4">قسم الإدارة التمريضية</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6">يركز القسم على بناء المهارات القيادية والإدارية اللازمة لتطوير جودة الرعاية في المؤسسات الصحية.</p>
              <Link className="text-tertiary-fixed-dim font-bold flex items-center gap-2 hover:translate-x-[-4px] transition-transform" to="/admin">
                تفاصيل القسم
              </Link>
            </motion.div>
            {/* Dept 2 */}
            <div className="md:col-span-3 lg:col-span-4 bg-primary text-white p-10 rounded-xl flex flex-col justify-between">
              <div>
                <Baby className="w-10 h-10 text-amber-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">قسم تمريض النساء والتوليد</h3>
                <p className="text-on-primary-container text-sm leading-relaxed">توفير تعليم متخصص في صحة الأم والمولود، والتركيز على العناية الشاملة خلال فترة الحمل والولادة.</p>
              </div>
              <div className="mt-8">
                <span className="text-xs tracking-widest text-amber-400/60 font-bold uppercase">Excellence in Maternity</span>
              </div>
            </div>
            {/* Dept 3 */}
            <div className="md:col-span-6 lg:col-span-4 bg-surface-container-lowest p-10 rounded-xl group border-b-4 border-transparent hover:border-amber-400 transition-all">
              <ShieldCheck className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-primary mb-4">قسم الجودة والاعتماد</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">تطبيق معايير الجودة المحلية والدولية في التعليم التمريضي والممارسة الإكلينيكية.</p>
            </div>
            {/* Dept 4 */}
            <div className="md:col-span-3 lg:col-span-6 bg-surface-container-lowest p-10 rounded-xl flex items-center gap-8 group">
              <div className="hidden sm:block w-40 h-40 rounded-xl overflow-hidden shrink-0">
                <img 
                  alt="Medical Surgical" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQumgrWbtFLoaHvaqnmx1i2cIrZ5j_N4rDWycsv2fnjJWS9GVMfkxQuuA0uOHoyNmUkKS_nf892QZKikp-R3q7djaSfyD00UxEzXyy_SOoCjoRP9eTsUC8doBI63gWTbUCEFqllx0L6aiTxL1xruKFGG1W6-b3xW5ZZG-gzP8uJt2IGBNKFTuglZ5TVAPOqu5XJ37P9NZcj312217tKWmyQRzPK5xUB1wyah1oCjNewAsYksoldBhPd7lPHXKMYv2yxR2PeLBc3RE" 
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">قسم تمريض الباطني والجراحي</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">أكبر الأقسام العلمية، يختص بالعناية بالمرضى البالغين المصابين بأمراض حادة أو مزمنة.</p>
              </div>
            </div>
            {/* Dept 5 */}
            <div className="md:col-span-3 lg:col-span-6 bg-secondary-container p-10 rounded-xl hover:bg-surface-container-highest transition-colors">
              <Stethoscope className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-primary mb-4">قسم تمريض الأطفال</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">إعداد كوادر متخصصة في رعاية الأطفال منذ الولادة وحتى المراهقة، مع مراعاة الجوانب التنموية والنفسية.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white font-headline leading-tight">جاهز لبدء مسيرتك المهنية في عالم التمريض؟</h2>
            <p className="text-on-primary-container text-lg">انضم إلى مجتمعنا الأكاديمي واستفد من فرص التدريب في كبرى المستشفيات.</p>
            <div className="pt-6">
              <button className="bg-amber-400 text-blue-900 px-12 py-5 rounded-lg text-lg font-black hover:bg-amber-500 transition-all shadow-2xl shadow-black/20">
                بوابة التسجيل والقبول
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
