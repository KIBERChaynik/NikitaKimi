import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Truck, Utensils } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: MapPin,
    title: 'Удобное расположение',
    description: 'Типографская улица, 9, 1 этаж. Московский район, Калининград',
  },
  {
    icon: Clock,
    title: 'Режим работы',
    description: 'Ежедневно с 12:00 до 24:00. Открыто для вас каждый день!',
  },
  {
    icon: Truck,
    title: 'Доставка',
    description: 'Служба доставки работает ежедневно с 9:00 до 00:00',
  },
  {
    icon: Utensils,
    title: 'Армянская кухня',
    description: 'Аутентичные блюда, приготовленные по традиционным рецептам',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.about-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Cards animation with stagger
      gsap.fromTo(
        '.about-card',
        { opacity: 0, y: 60, rotateX: 15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt effect for cards
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardEl: HTMLDivElement) => {
    const rect = cardEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardEl, {
      rotateY: x * 15,
      rotateX: -y * 15,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (cardEl: HTMLDivElement) => {
    gsap.to(cardEl, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a86c]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8b4513]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="about-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
            О нас
          </span>
          <h2 className="about-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Добро пожаловать в <span className="text-gradient-gold">Арарат</span>
          </h2>
          <p className="about-title text-[#a89b8c] text-lg max-w-3xl mx-auto leading-relaxed">
            Кафе "Арарат" — это место, где традиции армянской кухни встречаются с современным 
            сервисом. Мы предлагаем аутентичные блюда, приготовленные с любовью и уважением 
            к многовековым кулинарным традициям.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1000"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="about-card group preserve-3d"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div className="relative h-full glass-card rounded-2xl p-8 transition-all duration-300 hover:border-[#c9a86c]/30 hover:shadow-[0_20px_60px_rgba(201,168,108,0.15)]">
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#c9a86c]/20 to-[#c9a86c]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-[#c9a86c]" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-[#f5f0e8] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#a89b8c] leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#c9a86c]/10 to-transparent" />
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#c9a86c]/5 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '4.7', label: 'Рейтинг', suffix: '★' },
            { value: '133', label: 'Отзывов', suffix: '+' },
            { value: '12', label: 'Часов работы', suffix: '/7' },
            { value: '100', label: 'Блюд в меню', suffix: '+' },
          ].map((stat, index) => (
            <div 
              key={index}
              className="about-card text-center p-6 glass-card rounded-xl hover:border-[#c9a86c]/20 transition-colors"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-2">
                {stat.value}
                <span className="text-[#c9a86c]/60 text-2xl">{stat.suffix}</span>
              </div>
              <p className="text-[#a89b8c] text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
