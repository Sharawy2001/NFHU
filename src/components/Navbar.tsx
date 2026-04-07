import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'تمريض الأطفال', path: '/pediatric' },
    { name: 'تمريض النساء', path: '/maternity' },
    { name: 'الإدارة التمريضية', path: '/admin' },
    { name: 'الجودة والاعتماد', path: '/quality' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white/85 backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-4">
          <img 
            alt="University Logo" 
            className="h-12 w-auto object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9_R9Cp4eJLEF2kPNiG-oDivRVtr9HGN0MiD1f7bSiJ2GOBnTPjPq-hKGrBdHuWbwL-LwNTVaQ5MEem_iz5EHv2JRaMsREAr1_e-XAVx4BRmNfSbH_azdAvHSCKwB9MzdA37PqM_vThQ2gIHTNN3rlMHEa4rDSZUGC588nXF1CZ2vpIjhwqcICpFTUlLyHrd9UnsJPDn3Q95LDggTTMjfX5TpMAHu7XNhfrJjhx1bZJnCnA9LUNECFWe5J4uNvmHQ-DrfnNU06xZI" 
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-primary font-headline leading-tight">Capital University</span>
            <span className="text-xs font-bold text-amber-600 tracking-wider">Faculty of Nursing</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8 font-headline text-sm font-bold">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`transition-colors duration-300 ${
                location.pathname === link.path 
                  ? 'text-primary border-t-2 border-amber-400 pt-1' 
                  : 'text-slate-600 hover:text-amber-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block bg-primary text-on-primary px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-container transition-all active:scale-95 duration-200">
            بوابة الطلاب
          </button>
          <button 
            className="lg:hidden text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-6 px-8 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-lg font-bold ${location.pathname === link.path ? 'text-amber-600' : 'text-primary'}`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full bg-primary text-on-primary px-6 py-3 rounded-lg font-bold mt-4">
              بوابة الطلاب
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
