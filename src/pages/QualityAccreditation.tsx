import { motion } from 'motion/react';
import { CheckCircle, Users, Award, BarChart3, ClipboardCheck, Mail, ShieldCheck } from 'lucide-react';

export default function QualityAccreditation() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="asymmetric-hero relative overflow-hidden min-h-[450px] flex items-center">
        <div className="container mx-auto px-8 md:px-12 grid md:grid-cols-2 gap-12 items-center py-16">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative z-10"
          >
            <div className="inline-block px-3 py-1 mb-6 rounded bg-tertiary-fixed-dim text-on-tertiary-fixed-variant text-xs font-bold tracking-widest uppercase">
              Faculty of Nursing
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              قسم الجودة <br/> <span className="text-tertiary-fixed-dim">والاعتماد الأكاديمي</span>
            </h1>
            <p className="text-on-primary-container text-lg leading-relaxed max-w-xl">
              نلتزم بأعلى معايير التميز في التعليم والبحث العلمي لضمان تخريج كوادر تمريضية ذات كفاءة عالمية تلبي احتياجات المجتمع المحلي والدولي.
            </p>
          </motion.div>
          <div className="relative h-[400px] hidden md:block">
            <img 
              className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-2xl opacity-90 transform translate-x-8 translate-y-8" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmvmsK6ham9xnICCyQqoIQA_FFDiV-dhjEKAz4XGBbDzyVRZaCmB9fp3TTmqItdz4HvArbG3luR71ce_qWfbTqEyPMWjRzraB3-uMYXpaBLG3Csi0uiZ3B_629fH62P_bhEvgX6zWNLIcpteTSZUcB5DPLcS_1M4qOit1sbIlamSHDMv9dWBLeRKv0kOG4vUmQQmR56WC4pOSVVFvKKejxbwiRNe7o5Q-D2OKSQ3AKswmQHXvS1_xC_6i_FPfu3fy7eBT-KSYWDEw" 
              alt="University Building"
            />
            <div className="absolute inset-0 bg-primary/20 rounded-xl"></div>
          </div>
        </div>
      </section>

      {/* Department Head Section */}
      <section className="bg-surface py-24 px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="w-full md:w-1/3 bg-surface-container-lowest p-10 rounded-xl shadow-sm relative">
              <div className="mb-8">
                <img 
                  className="w-full aspect-square object-cover rounded-lg mb-6" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTC-8nJjzPdHsvj6gUzWdWymO6gLfcOkDkuuohIWWZ-N8aa0Dk-4EaAfhzNlqsj9HWgkMq89scHK6sXi-JaF4twtmp86QekcMzVh1yPYals4DCpcRq_IBHGytIYfxdJOZ6C6KxOPxafbaKTyOGwqNxA9HsQKuI32BGOkHCGYObjYX_GzePD-IO3o3u5eGAFcBeWts71Ybs1s82xB-UrUXl2rODe-IC7tA2GFAODkkBuLy_SkNgpRTJaXyo3pc8mCcZsSVQKgnFkgs" 
                  alt="Dr. Nora"
                />
                <h3 className="text-2xl font-black text-primary mb-1">د. نورة السبيعي</h3>
                <p className="text-tertiary-fixed-dim font-semibold text-sm">رئيس قسم الجودة والاعتماد</p>
              </div>
              <div className="space-y-4 border-t border-outline-variant/15 pt-6">
                <div className="flex items-center gap-3 text-on-surface-variant">
                  <Mail className="text-primary w-5 h-5" />
                  <span className="text-sm font-medium">n.subaie@capital.edu.sa</span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant">
                  <ShieldCheck className="text-primary w-5 h-5" />
                  <span className="text-sm font-medium">أستاذ مشارك - جودة التعليم</span>
                </div>
              </div>
              <div className="mt-8">
                <button className="w-full py-3 bg-primary text-on-primary rounded-md font-bold text-sm hover:opacity-90 transition-opacity">
                  كلمة رئيس القسم
                </button>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-4xl font-bold text-primary mb-8 relative inline-block">
                حول معايير الجودة في تعليم التمريض
                <span className="absolute -bottom-2 right-0 w-24 h-1 bg-tertiary-fixed-dim"></span>
              </h2>
              <div className="space-y-8 text-on-surface-variant leading-loose text-lg">
                <p>
                  يمثل قسم الجودة والاعتماد الركيزة الأساسية لضمان استمرارية التطوير في كلية التمريض بجامعة كابيتال. نحن نعمل وفق منظومة متكاملة تهدف إلى مواءمة المخرجات التعليمية مع المعايير الوطنية والدولية للاعتماد الأكاديمي.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 bg-surface-container-low rounded-lg hover:bg-secondary-container transition-colors duration-300">
                    <ClipboardCheck className="w-10 h-10 text-tertiary-fixed-dim mb-4" />
                    <h4 className="text-xl font-bold text-primary mb-2">التميز الإكلينيكي</h4>
                    <p className="text-base">تطبيق معايير صارمة في التدريب السريري لضمان سلامة المرضى وكفاءة الرعاية.</p>
                  </div>
                  <div className="p-8 bg-surface-container-low rounded-lg hover:bg-secondary-container transition-colors duration-300">
                    <BarChart3 className="w-10 h-10 text-tertiary-fixed-dim mb-4" />
                    <h4 className="text-xl font-bold text-primary mb-2">القياس والتقويم</h4>
                    <p className="text-base">تحليل مستمر لمؤشرات الأداء الأكاديمي والمهني لرفع جودة العملية التعليمية.</p>
                  </div>
                </div>
                <p>
                  تتركز جهودنا الحالية على الحصول على الاعتماد الدولي (ACEN) لتعزيز السمعة الأكاديمية للكلية وفتح آفاق مهنية أوسع لخريجينا في الأسواق العالمية. نؤمن بأن الجودة ليست مجرد هدف، بل هي رحلة مستمرة من التحسين والابتكار.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white px-8 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 bg-primary p-12 rounded-xl text-white flex flex-col justify-between">
              <h4 className="text-3xl font-bold mb-4">أهداف القسم الاستراتيجية</h4>
              <ul className="space-y-4 text-on-primary-container text-lg">
                <li className="flex items-center gap-3"><CheckCircle className="w-6 h-6" /> تحقيق الاعتماد الوطني والدولي الكامل</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-6 h-6" /> نشر ثقافة الجودة بين أعضاء هيئة التدريس</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-6 h-6" /> تطوير أساليب التعلم والتدريب المستمر</li>
              </ul>
            </div>
            <div className="bg-surface-container-high p-8 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-5xl font-black text-primary mb-2">98%</span>
              <span className="text-on-surface-variant font-bold">نسبة رضا جهات التوظيف</span>
            </div>
            <div className="bg-tertiary-fixed-dim p-8 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-5xl font-black text-primary mb-2">12</span>
              <span className="text-on-surface-variant font-bold">برنامج تدريبي سنوي</span>
            </div>
            <div className="md:col-span-1 bg-secondary-container p-8 rounded-xl flex flex-col items-center justify-center text-center">
              <Award className="w-12 h-12 text-primary mb-4" />
              <span className="text-primary font-bold text-lg">شهادة الآيزو 9001</span>
            </div>
            <div className="md:col-span-1 bg-surface-container-lowest p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-sm">
              <Users className="w-12 h-12 text-primary mb-4" />
              <span className="text-on-surface-variant font-bold text-lg">25 خبير جودة</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
