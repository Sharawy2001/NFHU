import { motion } from 'motion/react';
import { Mail, GraduationCap, Users, BarChart3 } from 'lucide-react';

export default function NursingAdmin() {
  const faculty = [
    { name: 'د. أحمد خالد', role: 'أستاذ الجودة الصحية', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH3a3ORWMgEqZvgyTZOve0ioocc3JPaUGePGv6QZbzKiqIxbACvBYK5GYmV_XsijHdSCL8DZ-QMwz4SaMgd0eMDBpgUuYu81E1yGC_6hbPzCQNacrbFWbtJ4v06q53sl8PvCHuIBVlk-izo7WuobNaEpmUjls-yjptdltBx20to9OUwWbcAe_GWmT_2uAloYawIBbTLqVGfHIgVZUf9wMQ0mTARoD-ld5KwBolyeYPC71gkUgYGz3b02akVl9A6KLoFLlWuqVA8S4' },
    { name: 'د. ليلى حسن', role: 'محاضر أول - اقتصاديات الصحة', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCU5yiHYJ54xzhlXmNUdl_L_MtcqS0f1tp6JZ3nRGpdlL1ytkt68NOtq1sFJgGY8IsbifUKKH5xM5Vob2LGMn21nF9VNQK4QljKLcbz3gsAUPMYC0LWlZGTj7yXC8kaXDS3rQwqlf6ZjIrWf8OeRbTP1iLCLNPlY4a5E3jQC_qPAIQ5bpzbzhmP8cYasKzQXbtEmJ9kDE5c-fhG_-3zV7OpTkJoGNLSF14_MEU9ZGOaVIV0UrMPGnUkFyvXIfZjwQKIPeyEDoD0TY' },
    { name: 'د. محمد عمر', role: 'أستاذ مساعد - التشريعات الصحية', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwiuS6Bz2EMYwTJw58acLezUo4vnjorM_zeCTr6VeE3Pf17AoYZhrvQX5FnrtbOmBc_8YugabMM1Oa6qXQDZWhoxbh-5mavqJdPns0BVBhVjf6TTNEEq3u6CJVmCQxdNX5kfn0HRt2iEKtPKGhTNPSwHRX8gODyN2b3djMubrStkk06oZ7BwQSHm36n3eX0XhKg3tBz2IS4jnTqxIRCHFPgFbAXWyoMD2GGzsg5-JQAGyTCkoHRWrMG0bj_mnBiY6rWMGDRW6yx9s' },
    { name: 'د. نورة السعدي', role: 'خبير سياسات تمريضية', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0gngBEM_gjkmMjAKXmb9Inf0w9BBPysQZhPUN7okBx-GVZNAH7O2gDnYbIRXDMViVsCEzvywCU9j7ea_BJjbURrPzly1XPHvJ2O0VsTLbNcO_5j0u6pZdqk1LtsdL7vDIsoh0nr41hYQkd93VJ2KUS6jGO1ESTsjcIKmxpPIkAxYOmDVPnRf54eEMYEfk91JZvFExQwBl-QWQKbQ4umbI1GNQ2r1kYTQ1s4Yqlk44rbd-F5KfGkhd-b_F9oscrRqsK-Fpyxj2Gk0' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="editorial-gradient relative overflow-hidden min-h-[450px] flex items-center">
        <div className="container mx-auto px-12 grid md:grid-cols-2 gap-12 items-center z-10">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-right"
          >
            <span className="inline-block text-tertiary-fixed-dim font-bold tracking-[0.2em] text-xs mb-4">قسم الإدارة التمريضية</span>
            <h1 className="text-on-primary text-5xl md:text-6xl font-extrabold mb-6 leading-tight">التميز في القيادة والسياسات الصحية</h1>
            <p className="text-on-primary-container text-lg max-w-xl leading-relaxed opacity-90">نعد قادة المستقبل في الرعاية الصحية من خلال دمج الممارسات الإدارية الحديثة مع أسمى مبادئ التمريض السريري.</p>
          </motion.div>
        </div>
        <div className="absolute top-0 left-0 w-full md:w-1/2 h-full opacity-30 md:opacity-100 pointer-events-none">
          <img 
            className="w-full h-full object-cover grayscale contrast-125 mix-blend-overlay" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7zBCFfmPvDWX3zztdXKUv4Dp3yGQzbzJjyM3_lDGp2pMDQREDmI4x-6Fl4Z4-rZgiQi07VJXLASm4aUcrL5m4ThOt1WeD6z0D-L0blE7LN9BxlR3yxb6-3-iRoWu3NuJaqVNQobfN1SkCuL_9OPf5ukYp0bKwg6UmA74Ya1bpYnTeEQOfpJrXfWMzSMOhcvoZa0SHFc2-QMLJqJiQnd8hBLIFUVd_nY4f8n_U1qJXTdQ9B_pJciVibg533lSpnbjhy8VQ1YdpTrY" 
            alt="Hospital Hallway"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-12">
          <div className="grid md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4 sticky top-32">
              <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm relative">
                <div className="w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 bg-surface-container-high">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoDaQTAiVA86GTsXa-Jd_P20xmyjawIjafQNNi89T-5x4jBUInGkdKn5cVxY8nNQ4WhUuj0uHJVaGDuVf0P_WS05xncJh0sCHMl1BvKEj-0LBH9jkOg4ON4QRaeEKfS_ZqPCETDyVyWtRyEITSDhPTHm9ti608Vdmkv1Q_NfrYasugCosSAhvwdA5nFpwEz8gj3pcKWkvQQIxszC7YDswn2lI5bBVkdGPilIypOkmQTUsJQ-jl2RjIJHekiCg1dwpNWE3CYdoMBng" 
                    alt="Dr. Sara"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-tertiary-fixed-dim font-bold text-xs uppercase tracking-widest">رئيس القسم</span>
                  <h3 className="text-2xl font-bold text-primary">د. سارة المنصوري</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">أستاذ مشارك في إدارة النظم الصحية، متخصصة في الحوكمة الإكلينيكية وقيادة التغيير في المؤسسات الصحية.</p>
                  <div className="pt-6 border-t border-outline-variant/15 flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-sm text-primary font-medium">
                      <Mail className="text-tertiary-fixed-dim w-5 h-5" />
                      s.almansoori@capital-nursing.edu
                    </div>
                    <div className="flex items-center gap-3 text-sm text-primary font-medium">
                      <GraduationCap className="text-tertiary-fixed-dim w-5 h-5" />
                      مبنى العلوم الطبية، مكتب 402
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-8 space-y-16">
              <div className="prose prose-blue max-w-none">
                <h2 className="text-3xl font-black text-primary mb-8 relative inline-block">
                  عن القسم
                  <span className="absolute bottom-[-10px] right-0 w-16 h-1 bg-tertiary-fixed-dim"></span>
                </h2>
                <p className="text-xl text-on-surface-variant leading-loose font-light mb-8">
                  يعتبر قسم الإدارة التمريضية ركيزة أساسية في كلية التمريض بجامعة كابيتال. نحن نؤمن بأن جودة الرعاية الصحية لا تعتمد فقط على المهارات السريرية، بل على كفاءة الإدارة ورؤية القيادة. يركز القسم على تأهيل كوادر تمريضية قادرة على إدارة الفرق، التخطيط الاستراتيجي، وضمان جودة الخدمات الصحية في بيئات العمل المعقدة.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                  <div className="bg-surface-container-low p-8 rounded-xl">
                    <BarChart3 className="w-10 h-10 text-primary mb-4" />
                    <h4 className="text-lg font-bold text-primary mb-3">الرؤية الأكاديمية</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">الريادة في تعليم الإدارة التمريضية والبحث العلمي لتطوير ممارسات قيادية تدعم سلامة المرضى وكفاءة النظم.</p>
                  </div>
                  <div className="bg-surface-container-low p-8 rounded-xl">
                    <Users className="w-10 h-10 text-primary mb-4" />
                    <h4 className="text-lg font-bold text-primary mb-3">الرسالة التعليمية</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">إعداد مهنيين متميزين في التمريض يمتلكون القدرة على اتخاذ القرار القائم على الأدلة وإدارة الموارد بفعالية.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-primary mb-4">هيئة التدريس</h2>
            <p className="text-on-surface-variant">نخبة من الأكاديميين والممارسين المتخصصين في قيادة النظم الصحية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {faculty.map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-surface-container-lowest p-6 rounded-lg text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden bg-slate-200">
                  <img className="w-full h-full object-cover" src={member.img} alt={member.name} />
                </div>
                <h4 className="font-bold text-primary">{member.name}</h4>
                <p className="text-xs text-on-surface-variant mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
