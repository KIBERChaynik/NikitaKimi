import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    alt: 'Интерьер кафе Арарат',
    category: 'Интерьер',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    alt: 'Уютная атмосфера',
    category: 'Интерьер',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
    alt: 'Хачапури',
    category: 'Блюда',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=800&q=80',
    alt: 'Долма',
    category: 'Блюда',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    alt: 'Суп Харчо',
    category: 'Блюда',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&q=80',
    alt: 'Пахлава',
    category: 'Десерты',
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-title',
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
        '.gallery-carousel',
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevLightboxImage = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Calculate 3D positions for carousel
  const getSlideStyle = (index: number) => {
    const diff = index - currentIndex;
    const normalizedDiff = ((diff + galleryImages.length + Math.floor(galleryImages.length / 2)) % galleryImages.length) - Math.floor(galleryImages.length / 2);
    
    const rotateY = normalizedDiff * 45;
    const translateZ = normalizedDiff === 0 ? 0 : -200;
    const translateX = normalizedDiff * 250;
    const opacity = Math.abs(normalizedDiff) > 1 ? 0 : 1 - Math.abs(normalizedDiff) * 0.4;
    const scale = normalizedDiff === 0 ? 1 : 0.8;

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 10 - Math.abs(normalizedDiff),
    };
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a86c]/5 rounded-full blur-[200px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="gallery-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
            Галерея
          </span>
          <h2 className="gallery-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Фото <span className="text-gradient-gold">кафе</span>
          </h2>
          <p className="gallery-title text-[#a89b8c] text-lg max-w-2xl mx-auto">
            Погрузитесь в атмосферу кафе "Арарат" — уютный интерьер и аппетитные блюда
          </p>
        </div>

        {/* 3D Carousel */}
        <div 
          ref={carouselRef}
          className="gallery-carousel relative h-[400px] md:h-[500px] perspective-1000"
        >
          <div className="absolute inset-0 flex items-center justify-center preserve-3d">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="absolute w-[280px] md:w-[350px] h-[350px] md:h-[400px] cursor-pointer preserve-3d transition-all duration-500"
                style={getSlideStyle(index)}
                onClick={() => openLightbox(index)}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] group">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Zoom icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-[#c9a86c]/90 flex items-center justify-center">
                      <ZoomIn className="w-6 h-6 text-[#1a1612]" />
                    </div>
                  </div>

                  {/* Category badge */}
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-3 py-1 bg-[#1a1612]/80 text-[#c9a86c] text-xs rounded-full">
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots indicator */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-[#c9a86c]'
                    : 'bg-[#c9a86c]/30 hover:bg-[#c9a86c]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail grid */}
        <div className="mt-12 grid grid-cols-3 md:grid-cols-6 gap-3">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative aspect-square rounded-lg overflow-hidden transition-all duration-300 ${
                index === currentIndex
                  ? 'ring-2 ring-[#c9a86c] ring-offset-2 ring-offset-[#1a1612]'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-[#1a1612]/95 backdrop-blur-xl flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300 z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => { e.stopPropagation(); prevLightboxImage(); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextLightboxImage(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-card flex items-center justify-center text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#1a1612] transition-all duration-300 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <div 
            className="max-w-5xl max-h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            />
            <p className="text-center text-[#a89b8c] mt-4">
              {galleryImages[lightboxIndex].alt}
            </p>
          </div>

          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 glass-card rounded-full">
            <span className="text-[#c9a86c]">
              {lightboxIndex + 1} / {galleryImages.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
