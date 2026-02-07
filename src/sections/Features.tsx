import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChefHat, Wine, Coffee, Music, Wifi, Car } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: ChefHat,
    title: 'Шеф-повар',
    description: 'Блюда от опытного шеф-повара, специализирующегося на армянской кухне',
  },
  {
    icon: Wine,
    title: 'Винная карта',
    description: 'Богатый выбор армянских и европейских вин',
  },
  {
    icon: Coffee,
    title: 'Кофе и десерты',
    description: 'Ароматный кофе и домашние десерты к вашему столу',
  },
  {
    icon: Music,
    title: 'Живая музыка',
    description: 'Приятная атмосфера с живой музыкой по выходным',
  },
  {
    icon: Wifi,
    title: 'Бесплатный Wi-Fi',
    description: 'Высокоскоростной интернет для наших гостей',
  },
  {
    icon: Car,
    title: 'Парковка',
    description: 'Удобная парковка рядом с кафе',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.features-title',
        { opacity: 0, y: 40 },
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

      // Feature items with stagger
      gsap.fromTo(
        '.feature-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 75%',
          },
        }
      );

      // Image animation
      gsap.fromTo(
        '.features-image',
        { opacity: 0, scale: 0.9, rotateY: -15 },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1,
          scrollTrigger: {
            trigger: '.features-image',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#c9a86c]/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Features list */}
          <div>
            <span className="features-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
              Преимущества
            </span>
            <h2 className="features-title font-display text-4xl sm:text-5xl font-bold text-[#f5f0e8] mb-8">
              Почему выбирают <span className="text-gradient-gold">нас</span>
            </h2>

            <div className="features-grid space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-item group flex items-start gap-4 p-4 rounded-xl hover:bg-[#c9a86c]/5 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a86c]/20 group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-[#c9a86c]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#f5f0e8] mb-1 group-hover:text-[#c9a86c] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#a89b8c] text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="features-image relative perspective-1000">
            <div className="relative preserve-3d">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
                  alt="Интерьер кафе Арарат"
                  className="w-full h-[500px] object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/60 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#c9a86c] flex items-center justify-center">
                    <span className="text-[#1a1612] font-display font-bold text-xl">А</span>
                  </div>
                  <div>
                    <p className="text-[#f5f0e8] font-semibold">Кафе Арарат</p>
                    <p className="text-[#a89b8c] text-sm">С 2015 года</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-[#c9a86c]/20 rounded-xl" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#c9a86c]/10 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
