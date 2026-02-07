import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Star, MapPin, Clock, Phone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 80, rotateX: -30 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.hero-badge',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          '.hero-btn',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, stagger: 0.15, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-info-card',
          { opacity: 0, y: 50, rotateX: 20 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.1, duration: 0.8 },
          '-=0.4'
        );

      // Scroll indicator animation
      gsap.to('.scroll-indicator', {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'power1.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePosition({ x, y });
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Apply 3D transform to title
  useEffect(() => {
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        rotateY: mousePosition.x * 10,
        rotateX: -mousePosition.y * 10,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }, [mousePosition]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden perspective-1000"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')`,
            transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1612]/70 via-[#1a1612]/50 to-[#1a1612]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1612]/80 via-transparent to-[#1a1612]/80" />
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {/* Floating orbs */}
        <div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#c9a86c]/10 blur-[80px] floating"
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
          }}
        />
        <div 
          className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-[#8b4513]/15 blur-[60px] floating-delayed"
          style={{
            transform: `translate(${mousePosition.x * -25}px, ${mousePosition.y * -25}px)`,
          }}
        />
        
        {/* Decorative lines */}
        <svg className="absolute top-20 left-10 w-32 h-32 opacity-20" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#c9a86c" strokeWidth="0.5" strokeDasharray="5 5" />
        </svg>
        <svg className="absolute bottom-32 right-10 w-48 h-48 opacity-15" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#c9a86c" strokeWidth="0.5" strokeDasharray="10 5" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center" ref={contentRef}>
          {/* Rating Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? 'fill-[#c9a86c] text-[#c9a86c]' : 'fill-[#c9a86c]/70 text-[#c9a86c]/70'} star-animate`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <span className="text-[#c9a86c] font-semibold">4.7</span>
            <span className="text-[#a89b8c] text-sm">(133 оценки)</span>
          </div>

          {/* Main Title with 3D effect */}
          <h1
            ref={titleRef}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-[#f5f0e8] mb-6 preserve-3d"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="text-gradient-gold inline-block">Арарат</span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="font-accent text-2xl sm:text-3xl md:text-4xl text-[#a89b8c] italic mb-4"
          >
            Кафе армянской кухни
          </p>

          <p className="text-[#a89b8c]/80 text-lg max-w-2xl mx-auto mb-10">
            Аутентичные блюда, уютная атмосфера и гостеприимство в самом сердце Калининграда
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#menu" className="hero-btn">
              <Button 
                size="lg"
                className="bg-[#c9a86c] text-[#1a1612] hover:bg-[#e0c99a] px-8 py-6 text-lg font-semibold glow-gold-hover transition-all duration-300"
              >
                Смотреть меню
              </Button>
            </a>
            <a href="#contacts" className="hero-btn">
              <Button 
                size="lg"
                variant="outline"
                className="border-[#c9a86c]/50 text-[#c9a86c] hover:bg-[#c9a86c]/10 px-8 py-6 text-lg transition-all duration-300"
              >
                Забронировать стол
              </Button>
            </a>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="hero-info-card glass-card rounded-xl p-4 flex items-center gap-3 hover:border-[#c9a86c]/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#c9a86c]" />
              </div>
              <div className="text-left">
                <p className="text-[#a89b8c] text-xs">Адрес</p>
                <p className="text-[#f5f0e8] text-sm font-medium">Типографская, 9</p>
              </div>
            </div>

            <div className="hero-info-card glass-card rounded-xl p-4 flex items-center gap-3 hover:border-[#c9a86c]/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#c9a86c]" />
              </div>
              <div className="text-left">
                <p className="text-[#a89b8c] text-xs">Режим работы</p>
                <p className="text-[#f5f0e8] text-sm font-medium">12:00 — 00:00</p>
              </div>
            </div>

            <a href="tel:+74012772122" className="hero-info-card glass-card rounded-xl p-4 flex items-center gap-3 hover:border-[#c9a86c]/30 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a86c]/20 transition-colors">
                <Phone className="w-5 h-5 text-[#c9a86c]" />
              </div>
              <div className="text-left">
                <p className="text-[#a89b8c] text-xs">Телефон</p>
                <p className="text-[#f5f0e8] text-sm font-medium">+7 (4012) 77-21-22</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 scroll-indicator">
        <a 
          href="#about" 
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-2 text-[#a89b8c] hover:text-[#c9a86c] transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Узнать больше</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
