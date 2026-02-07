import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Leaf, ChefHat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categories = ['Все', 'Холодные закуски', 'Горячие блюда', 'Супы', 'Десерты'];

const menuItems = [
  {
    id: 1,
    name: 'Хачапури по-аджарски',
    description: 'Свежая лепёшка с сыром и яйцом, запечённая в дровяной печи',
    price: '450 ₽',
    category: 'Горячие блюда',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80',
    isHot: true,
    isVegetarian: false,
  },
  {
    id: 2,
    name: 'Долма',
    description: 'Виноградные листья, фаршированные рисом и бараниной',
    price: '520 ₽',
    category: 'Горячие блюда',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=400&q=80',
    isHot: true,
    isVegetarian: false,
  },
  {
    id: 3,
    name: 'Харчо',
    description: 'Традиционный армянский суп с говядиной и рисом',
    price: '380 ₽',
    category: 'Супы',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
    isHot: true,
    isVegetarian: false,
  },
  {
    id: 4,
    name: 'Баклажаны по-грузински',
    description: 'Запечённые баклажаны с ореховой пастой и специями',
    price: '350 ₽',
    category: 'Холодные закуски',
    image: 'https://images.unsplash.com/photo-1529312266912-b33cf6227e24?w=400&q=80',
    isHot: false,
    isVegetarian: true,
  },
  {
    id: 5,
    name: 'Лобио',
    description: 'Традиционное блюдо из красной фасоли с пряностями',
    price: '320 ₽',
    category: 'Горячие блюда',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400&q=80',
    isHot: true,
    isVegetarian: true,
  },
  {
    id: 6,
    name: 'Пахлава',
    description: 'Слоёный десерт с орехами и мёдом',
    price: '280 ₽',
    category: 'Десерты',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&q=80',
    isHot: false,
    isVegetarian: true,
  },
];

export default function Menu() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('Все');

  const filteredItems = activeCategory === 'Все' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.menu-title',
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

      gsap.fromTo(
        '.menu-card',
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate cards when category changes
  useEffect(() => {
    gsap.fromTo(
      '.menu-card',
      { opacity: 0, y: 30, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.08 }
    );
  }, [activeCategory]);

  // 3D tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardEl: HTMLDivElement) => {
    const rect = cardEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardEl, {
      rotateY: x * 12,
      rotateX: -y * 12,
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
      id="menu"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#c9a86c]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[#8b4513]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="menu-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
            Меню
          </span>
          <h2 className="menu-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Наши <span className="text-gradient-gold">блюда</span>
          </h2>
          <p className="menu-title text-[#a89b8c] text-lg max-w-2xl mx-auto">
            Попробуйте лучшие блюда армянской кухни, приготовленные по традиционным рецептам
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-[#c9a86c] text-[#1a1612]'
                  : 'bg-[#c9a86c]/10 text-[#c9a86c] hover:bg-[#c9a86c]/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="menu-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="menu-card preserve-3d"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div className="group relative h-full glass-card rounded-2xl overflow-hidden hover:border-[#c9a86c]/30 transition-all duration-300">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612] via-transparent to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {item.isHot && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-red-500/80 rounded-full text-xs text-white">
                        <Flame className="w-3 h-3" />
                        Острое
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-green-500/80 rounded-full text-xs text-white">
                        <Leaf className="w-3 h-3" />
                        Веган
                      </span>
                    )}
                  </div>

                  {/* Price badge */}
                  <div className="absolute bottom-3 right-3">
                    <span className="px-3 py-1 bg-[#c9a86c] text-[#1a1612] font-semibold rounded-full text-sm">
                      {item.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <ChefHat className="w-4 h-4 text-[#c9a86c]" />
                    <span className="text-[#a89b8c] text-xs">{item.category}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#f5f0e8] mb-2 group-hover:text-[#c9a86c] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[#a89b8c] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#c9a86c]/10 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View full menu button */}
        <div className="text-center mt-12">
          <a 
            href="https://vk.com/club114048173" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#c9a86c]/50 text-[#c9a86c] rounded-full hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300"
          >
            <span className="font-medium">Смотреть полное меню</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
