import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/15 bg-slate-50 dark:bg-slate-900 py-12">
      <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-right">
          <span className="text-xl font-black text-primary dark:text-blue-100">جامعة العاصمة الدولية</span>
          <p className="text-xs text-slate-500 mt-2 font-body">© 2024 كلية التمريض - جامعة كابيتال. جميع الحقوق محفوظة</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 font-body text-sm">
          <Link className="text-slate-500 dark:text-slate-400 hover:underline hover:text-primary transition-colors" to="#">سياسة الخصوصية</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:underline hover:text-primary transition-colors" to="#">شروط الاستخدام</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:underline hover:text-primary transition-colors" to="#">خريطة الموقع</Link>
          <Link className="text-slate-500 dark:text-slate-400 hover:underline hover:text-primary transition-colors" to="#">التحقق الأكاديمي</Link>
        </div>
      </div>
    </footer>
  );
}
