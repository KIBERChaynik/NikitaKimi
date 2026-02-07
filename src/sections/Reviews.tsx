import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, ThumbsUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    id: 1,
    name: 'Анна М.',
    avatar: 'АМ',
    rating: 5,
    date: '2 недели назад',
    text: 'Прекрасное кафе с атмосферой! Хачапури по-аджарски — просто божественно. Обслуживание на высшем уровне, персонал очень вежливый. Обязательно приду ещё!',
    likes: 12,
  },
  {
    id: 2,
    name: 'Дмитрий К.',
    avatar: 'ДК',
    rating: 5,
    date: 'месяц назад',
    text: 'Лучшее место для семейного ужина. Долма и харчо — именно такими они должны быть! Интерьер уютный, цены адекватные. Рекомендую всем!',
    likes: 8,
  },
  {
    id: 3,
    name: 'Елена В.',
    avatar: 'ЕВ',
    rating: 4,
    date: '2 месяца назад',
    text: 'Очень вкусная кухня, особенно понравилась пахлава! Единственный минус — в выходные бывает многолюдно, лучше бронировать столик заранее.',
    likes: 5,
  },
  {
    id: 4,
    name: 'Сергей П.',
    avatar: 'СП',
    rating: 5,
    date: '3 месяца назад',
    text: 'Отличная доставка! Заказывал на дом, всё привезли горячим и вкусным. Порции большие, цены приятные. Теперь буду заказывать чаще.',
    likes: 15,
  },
  {
    id: 5,
    name: 'Мария Л.',
    avatar: 'МЛ',
    rating: 5,
    date: '3 месяца назад',
    text: 'Праздновали здесь день рождения — всё было идеально! Персонал помог с организацией, еда великолепная. Гости остались довольны!',
    likes: 10,
  },
  {
    id: 6,
    name: 'Игорь Н.',
    avatar: 'ИН',
    rating: 4,
    date: '4 месяца назад',
    text: 'Хорошее кафе с аутентичной кухней. Лобио просто отличное! Винная карта порадовала выбором армянских вин.',
    likes: 7,
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reviews-title',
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

      // Floating cards animation
      gsap.fromTo(
        '.review-card',
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: {
            each: 0.1,
            from: 'random',
          },
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardEl: HTMLDivElement) => {
    const rect = cardEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardEl, {
      rotateY: x * 10,
      rotateX: -y * 10,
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
      id="reviews"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a86c]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#8b4513]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="reviews-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
            Отзывы
          </span>
          <h2 className="reviews-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Что говорят <span className="text-gradient-gold">гости</span>
          </h2>
          
          {/* Overall rating */}
          <div className="reviews-title inline-flex items-center gap-4 glass-card rounded-full px-6 py-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < 4 ? 'fill-[#c9a86c] text-[#c9a86c]' : 'fill-[#c9a86c]/70 text-[#c9a86c]/70'}`}
                />
              ))}
            </div>
            <div className="text-left">
              <span className="text-[#f5f0e8] font-semibold text-lg">4.7</span>
              <span className="text-[#a89b8c] text-sm ml-2">133 оценки</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card preserve-3d"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div className="relative h-full glass-card rounded-2xl p-6 hover:border-[#c9a86c]/30 transition-all duration-300 group">
                {/* Quote icon */}
                <Quote className="absolute top-4 right-4 w-8 h-8 text-[#c9a86c]/20" />

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9a86c] to-[#9a7b4a] flex items-center justify-center">
                    <span className="text-[#1a1612] font-semibold">{review.avatar}</span>
                  </div>
                  <div>
                    <h4 className="text-[#f5f0e8] font-semibold">{review.name}</h4>
                    <p className="text-[#a89b8c] text-xs">{review.date}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'fill-[#c9a86c] text-[#c9a86c]' : 'text-[#a89b8c]/30'}`}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#a89b8c] leading-relaxed mb-4">
                  {review.text}
                </p>

                {/* Footer */}
                <div className="flex items-center gap-2 text-[#a89b8c]/60 text-sm">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{review.likes}</span>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#c9a86c]/5 to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://vk.com/club114048173" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#c9a86c] hover:text-[#e0c99a] transition-colors"
          >
            <span>Смотреть все отзывы</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
