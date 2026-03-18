import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Users, Apple, Phone, Mail, MapPin, Menu, X, Award, Clock, Target } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  email: string;
}

const VigorFitness: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({ name: '', phone: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    setIsMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    console.log('Lead captured:', formData);
    
    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({ name: '', phone: '', email: '' });

    // Auto hide success after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/972506983377', '_blank');
  };

  const services = [
    {
      icon: Dumbbell,
      title: "אימון אישי",
      description: "תוכניות אימון מותאמות אישית עם מאמן מקצועי שדוחף אותך להישגים חדשים",
      color: "#ff4500"
    },
    {
      icon: Users,
      title: "אימוני קבוצות",
      description: "אימונים אנרגטיים בקבוצות קטנות. תחרות, מוטיבציה ותוצאות מוכחות",
      color: "#a3e635"
    },
    {
      icon: Apple,
      title: "ייעוץ תזונה",
      description: "תכניות תזונה מותאמות אישית. ליווי צמוד של דיאטנית מוסמכת",
      color: "#ff4500"
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: "תוצאות מהירות",
      desc: "80% מהחברים רואים שיפור משמעותי תוך 30 יום"
    },
    {
      icon: Award,
      title: "מאמנים מקצועיים",
      desc: "צוות מאמנים עם ניסיון של מעל 10 שנים בתחום"
    },
    {
      icon: Clock,
      title: "גמישות מלאה",
      desc: "אימונים 6 ימים בשבוע, בשעות נוחות לך"
    }
  ];

  const testimonials = [
    {
      name: "דניאל כהן",
      role: "מנהל בכיר",
      quote: "בזכות VIGOR הצלחתי להוריד 18 ק״ג ולהגיע לכושר הטוב ביותר בחיי. המאמנים מדהימים!",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "מיכל לוי",
      role: "אמא לשלושה",
      quote: "הקהילה והליווי האישי שינו לי את החיים. אני מרגישה חזקה ומלאת אנרגיה!",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "יוסי אברהם",
      role: "יזם",
      quote: "התוכנית שלהם בנתה לי שרירים ותחושת ביטחון. מומלץ בחום!",
      image: "https://randomuser.me/api/portraits/men/67.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden" dir="rtl">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ff4500] rounded-full flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="font-bold text-3xl tracking-tighter">VIGOR</div>
              <div className="text-[10px] text-[#ff4500] -mt-1">FITNESS</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#services" className="hover:text-[#ff4500] transition-colors">שירותים</a>
            <a href="#why" className="hover:text-[#ff4500] transition-colors">למה אנחנו</a>
            <a href="#testimonials" className="hover:text-[#ff4500] transition-colors">סיפורי הצלחה</a>
            <a href="#join" className="hover:text-[#ff4500] transition-colors">הצטרף</a>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWhatsApp}
              className="hidden md:flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#ff4500] hover:text-white transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              התקשר עכשיו
            </motion.button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-12 h-12 flex items-center justify-center"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0a0a] border-t border-white/10"
            >
              <div className="flex flex-col px-6 py-8 text-lg font-medium gap-6">
                <a href="#services" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff4500]">שירותים</a>
                <a href="#why" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff4500]">למה VIGOR</a>
                <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff4500]">סיפורי הצלחה</a>
                <a href="#join" onClick={() => setIsMenuOpen(false)} className="hover:text-[#ff4500]">הצטרפו עכשיו</a>
                
                <motion.button 
                  onClick={handleWhatsApp}
                  className="mt-4 bg-[#ff4500] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" /> התקשרו אלינו בווטסאפ
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.jpg" 
            alt="VIGOR Fitness Gym" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(#ff4500_0.8px,transparent_1px)] bg-[length:4px_4px] opacity-40" />
        </div>

        <div className="relative z-10 max-w-5xl px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-1.5 rounded-full border border-white/30 bg-white/5 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#ff4500] animate-pulse" />
              <span className="uppercase tracking-[3px] text-xs font-medium">תל אביב • 2025</span>
            </div>
            
            <h1 className="text-6xl md:text-[92px] font-black tracking-[-4px] leading-[0.95] mb-6">
              VIGOR FITNESS
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#ff4500] mb-8">
              דוחפים אותך לקצה
            </h2>
            
            <p className="max-w-2xl mx-auto text-xl md:text-2xl text-white/80 mb-12 leading-tight">
              תוכניות אימון אישיות, ליווי תזונתי צמוד וקהילה חזקה.<br />הגיע הזמן לשינוי שלך.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button 
                onClick={scrollToForm}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.985 }}
                className="group relative px-14 py-6 bg-white text-black rounded-3xl text-xl font-bold overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  אני רוצה להתחיל עכשיו 
                  <motion.span 
                    animate={{ x: [0, 6, 0] }} 
                    transition={{ repeat: Infinity, duration: 1.4 }}
                  >→</motion.span>
                </span>
                <div className="absolute inset-0 bg-[#ff4500] translate-y-full group-hover:translate-y-0 transition-transform" />
              </motion.button>
              
              <motion.button 
                onClick={handleWhatsApp}
                whileHover={{ scale: 1.03 }}
                className="px-10 py-6 border-2 border-white/70 hover:border-white rounded-3xl text-lg font-semibold flex items-center justify-center gap-3 transition-all"
              >
                דבר איתנו בווטסאפ
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="text-xs tracking-[2px] mb-2 opacity-60">גללו למטה</div>
          <motion.div 
            animate={{ y: [0, 12, 0] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-9 border border-white/60 rounded-full flex justify-center pt-1.5"
          >
            <motion.div className="w-0.5 h-2 bg-white rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 border-t border-white/10 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="uppercase tracking-[4px] text-[#ff4500] text-sm mb-4">השירותים שלנו</div>
            <h2 className="text-5xl font-bold tracking-tight">מה אנחנו מציעים</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-zinc-950 border border-white/10 rounded-3xl p-12 hover:border-[#ff4500]/50 transition-all duration-500 flex flex-col"
              >
                <div className="mb-10">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-900 mb-8 group-hover:scale-110 transition-transform" style={{ color: service.color }}>
                    <service.icon size={52} strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="text-4xl font-bold mb-6 tracking-tight">{service.title}</h3>
                <p className="text-xl text-white/70 leading-relaxed flex-1">{service.description}</p>
                
                <div className="pt-8 mt-auto border-t border-white/10 text-sm text-[#ff4500] flex items-center gap-2 group-hover:gap-3 transition-all">
                  גלו עוד <span>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY VIGOR SECTION */}
      <section id="why" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[#a3e635]">למה VIGOR</div>
              <h2 className="text-6xl font-bold leading-none tracking-tighter mt-3 mb-10">הפלטפורמה<br />שמשנה חיים</h2>
              
              <div className="space-y-8">
                {benefits.map((benefit, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex gap-6"
                  >
                    <div className="mt-1 flex-shrink-0 w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center">
                      <benefit.icon className="w-8 h-8 text-[#ff4500]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-3xl tracking-tight mb-2">{benefit.title}</h4>
                      <p className="text-xl text-white/70">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden">
              <img 
                src="/images/athletes.jpg" 
                alt="Athletes Training" 
                className="w-full aspect-[16/13] object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-7xl font-bold text-[#ff4500]">+4200</div>
                    <div className="text-lg opacity-80">חברים כבר הצטרפו</div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold">תל אביב</div>
                    <div className="uppercase text-xs tracking-widest opacity-70">ישראל</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 border-t border-white/10 bg-black relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#a3e635] text-sm tracking-[4px]">סיפורי הצלחה אמיתיים</div>
            <h2 className="text-5xl font-bold tracking-tight mt-3">הם עשו את זה.<br />אתה הבא בתור</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-zinc-950 border border-white/10 p-9 rounded-3xl group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#ff4500]/30" 
                  />
                  <div>
                    <div className="font-semibold text-xl">{testimonial.name}</div>
                    <div className="text-[#ff4500] text-sm">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="italic text-2xl leading-tight tracking-tight text-white/90">
                  &ldquo;{testimonial.quote}&rdquo;
                </div>
                
                <div className="h-px bg-white/10 my-8" />
                
                <div className="flex items-center gap-1 text-[#a3e635]">
                  ★★★★☆
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM SECTION */}
      <section id="join" ref={formRef} className="py-24 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline text-sm px-5 py-1 rounded-full bg-white/5 text-[#ff4500] mb-4">הזדמנות אחרונה להצטרף</div>
            <h2 className="text-6xl font-bold tracking-tight">הצטרפו למהפכה</h2>
            <p className="mt-4 text-2xl text-white/70">קבלו הצעה אישית חינם + שיחת ייעוץ</p>
          </div>

          <div className="bg-zinc-950 rounded-3xl border border-white/10 p-12 md:p-16 relative">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-sm mb-3 tracking-widest text-white/70">שם מלא</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#ff4500] text-white px-7 py-5 rounded-2xl text-lg placeholder:text-white/40 focus:outline-none transition"
                  placeholder="שם מלא"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-3 tracking-widest text-white/70">מספר טלפון</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#ff4500] text-white px-7 py-5 rounded-2xl text-lg placeholder:text-white/40 focus:outline-none transition"
                  placeholder="050-6983377"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-3 tracking-widest text-white/70">כתובת אימייל</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#ff4500] text-white px-7 py-5 rounded-2xl text-lg placeholder:text-white/40 focus:outline-none transition"
                  placeholder="האימייל שלך"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                className="mt-6 w-full py-7 bg-gradient-to-r from-[#ff4500] to-[#ff6b00] rounded-2xl font-bold text-2xl flex items-center justify-center gap-3 shadow-[0_0_60px_-10px] shadow-[#ff4500] disabled:opacity-80"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                    שולח...
                  </div>
                ) : (
                  "שלחו לי פרטים"
                )}
              </motion.button>
            </form>
            
            <div className="text-center text-xs mt-9 opacity-60 tracking-widest">הפרטים שלך נשמרים בסודיות מוחלטת • נחזור אליך תוך 24 שעות</div>
          </div>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer className="bg-black border-t border-white/10 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-y-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-9 h-9 bg-[#ff4500] rounded-xl flex items-center justify-center">
                <Dumbbell className="text-black w-5 h-5" />
              </div>
              <div className="text-4xl font-bold tracking-[-1px]">VIGOR</div>
            </div>
            <p className="max-w-md text-white/70 text-lg">
              חדר כושר איכותי ומניע בעיר. אימונים, תזונה והתמדה. 
            </p>
            <div className="mt-8 flex gap-4">
              <button onClick={handleWhatsApp} className="flex-1 md:flex-none flex items-center justify-center gap-3 py-4 border border-white/20 hover:bg-white/5 rounded-2xl transition">
                <Phone className="w-5 h-5" /> WhatsApp
              </button>
              <a href="mailto:ofiralali1@gmail.com" className="flex-1 md:flex-none flex items-center justify-center gap-3 py-4 border border-white/20 hover:bg-white/5 rounded-2xl transition">
                <Mail className="w-5 h-5" /> שלחו אימייל
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="uppercase text-xs mb-6 text-white/50">קישורים מהירים</div>
            <div className="space-y-4 text-lg">
              <a href="#services" className="block hover:text-[#ff4500]">שירותים</a>
              <a href="#why" className="block hover:text-[#ff4500]">למה אנחנו</a>
              <a href="#join" className="block hover:text-[#ff4500]">הצטרפות</a>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="uppercase text-xs mb-6 text-white/50">צרו קשר</div>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1"><Phone className="w-5 h-5 text-[#ff4500]" /></div>
                <div>
                  <a href="https://wa.me/972506983377" className="block text-3xl font-semibold hover:text-[#ff4500]">050-6983377</a>
                  <div className="text-sm text-white/60">זמינים 7:00-22:00</div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1"><Mail className="w-5 h-5 text-[#ff4500]" /></div>
                <div>
                  <a href="mailto:ofiralali1@gmail.com" className="block hover:text-[#ff4500]">ofiralali1@gmail.com</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1"><MapPin className="w-5 h-5 text-[#ff4500]" /></div>
                <div>
                  <div className="font-semibold">תל אביב, ישראל</div>
                  <div className="text-sm text-white/60">רחוב אילת 12, פלורנטין</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-white/40 mt-20">
          © {new Date().getFullYear()} VIGOR FITNESS • כל הזכויות שמורות • בניית אתר על ידי AI
        </div>
      </footer>

      {/* SUCCESS MODAL */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-zinc-950 border border-[#ff4500]/50 rounded-3xl max-w-md w-full p-14 text-center"
            >
              <div className="mx-auto w-20 h-20 rounded-full bg-[#ff4500]/10 flex items-center justify-center mb-8">
                <Award className="text-[#ff4500] w-10 h-10" />
              </div>
              
              <h3 className="text-4xl font-bold mb-3">תודה רבה!</h3>
              <p className="text-2xl text-white/80 mb-8">הפרטים נשלחו בהצלחה</p>
              
              <p className="text-white/70 mb-10">ניצור איתך קשר במהירות כדי להתחיל את המסע שלך. תודה שבחרת ב-VIGOR!</p>
              
              <button 
                onClick={() => setShowSuccess(false)}
                className="px-10 py-4 border border-white rounded-2xl text-sm hover:bg-white hover:text-black transition"
              >
                חזרה לדף
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VigorFitness;
