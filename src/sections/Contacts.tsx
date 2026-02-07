import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Clock, Mail, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    title: 'Адрес',
    content: 'Типографская улица, 9, 1 этаж',
    subContent: 'Московский район, Калининград, 236004',
    href: 'https://yandex.ru/maps/-/CDX4zM~8',
  },
  {
    icon: Phone,
    title: 'Телефоны',
    content: '+7 (4012) 77-21-22',
    subContent: '+7 911 461-08-10',
    href: 'tel:+74012772122',
  },
  {
    icon: Clock,
    title: 'Режим работы',
    content: 'Кафе: ежедневно 12:00 — 00:00',
    subContent: 'Доставка: пн-вс 9:00 — 00:00',
    href: null,
  },
  {
    icon: Mail,
    title: 'Социальные сети',
    content: 'ВКонтакте',
    subContent: 'WhatsApp, Viber',
    href: 'https://vk.com/club114048173',
  },
];

export default function Contacts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contacts-title',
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
        '.contact-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.contact-cards',
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.contact-form',
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.map-container',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: '.map-container',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', message: '' });
      
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section
      id="contacts"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c9a86c]/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#8b4513]/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="contacts-title inline-block text-[#c9a86c] text-sm uppercase tracking-[0.3em] mb-4">
            Контакты
          </span>
          <h2 className="contacts-title font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f5f0e8] mb-6">
            Свяжитесь с <span className="text-gradient-gold">нами</span>
          </h2>
          <p className="contacts-title text-[#a89b8c] text-lg max-w-2xl mx-auto">
            Забронируйте столик, закажите доставку или просто задайте вопрос — мы всегда рады помочь!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Cards */}
          <div className="contact-cards space-y-4">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="contact-card group"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-5 glass-card rounded-xl hover:border-[#c9a86c]/30 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a86c]/20 group-hover:scale-110 transition-all duration-300">
                      <item.icon className="w-6 h-6 text-[#c9a86c]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[#f5f0e8] font-semibold mb-1">{item.title}</h4>
                      <p className="text-[#c9a86c]">{item.content}</p>
                      <p className="text-[#a89b8c] text-sm">{item.subContent}</p>
                    </div>
                    {item.href.startsWith('http') && (
                      <ExternalLink className="w-5 h-5 text-[#a89b8c] group-hover:text-[#c9a86c] transition-colors" />
                    )}
                  </a>
                ) : (
                  <div className="flex items-start gap-4 p-5 glass-card rounded-xl">
                    <div className="w-12 h-12 rounded-lg bg-[#c9a86c]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#c9a86c]" />
                    </div>
                    <div>
                      <h4 className="text-[#f5f0e8] font-semibold mb-1">{item.title}</h4>
                      <p className="text-[#c9a86c]">{item.content}</p>
                      <p className="text-[#a89b8c] text-sm">{item.subContent}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Social buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="https://vk.com/club114048173"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-[#0077FF]/20 text-[#0077FF] rounded-lg hover:bg-[#0077FF]/30 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.598-.19 1.365 1.26 2.18 1.817.616.423 1.084.33 1.084.33l2.177-.03s1.14-.071.599-.97c-.044-.073-.314-.66-1.617-1.867-1.364-1.261-1.182-1.057.462-3.238.999-1.332 1.398-2.146 1.273-2.494-.12-.332-.858-.244-.858-.244l-2.45.015s-.182-.025-.316.056c-.132.08-.217.265-.217.265s-.39 1.037-.91 1.92c-1.096 1.86-1.534 1.96-1.714 1.842-.418-.27-.314-1.085-.314-1.663 0-1.808.274-2.562-.533-2.758-.268-.065-.464-.108-1.148-.115-.876-.01-1.618.003-2.039.209-.28.138-.495.444-.364.462.163.022.532.1.727.363.252.34.243 1.102.243 1.102s.145 2.13-.34 2.394c-.332.182-.788-.19-1.766-1.893-.502-.87-.88-1.83-.88-1.83s-.073-.18-.203-.276c-.158-.118-.378-.155-.378-.155l-2.33.016s-.35.01-.478.162c-.115.137-.009.42-.009.42s1.834 4.291 3.91 6.453c1.903 1.982 4.066 1.849 4.066 1.849h.98z"/>
                </svg>
                <span className="font-medium">ВКонтакте</span>
              </a>
              <a
                href="https://wa.me/79114610810"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 bg-[#25D366]/20 text-[#25D366] rounded-lg hover:bg-[#25D366]/30 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">WhatsApp</span>
              </a>
              <a
                href="viber://chat?number=79114610810"
                className="flex items-center gap-2 px-5 py-3 bg-[#7360F2]/20 text-[#7360F2] rounded-lg hover:bg-[#7360F2]/30 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">Viber</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <div className="glass-card rounded-2xl p-6 lg:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#f5f0e8] mb-2">
                Напишите нам
              </h3>
              <p className="text-[#a89b8c] mb-6">
                Заполните форму, и мы свяжемся с вами в ближайшее время
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[#a89b8c] text-sm mb-2">Ваше имя</label>
                  <Input
                    type="text"
                    placeholder="Иван Иванов"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-[#1a1612]/50 border-[#c9a86c]/20 text-[#f5f0e8] placeholder:text-[#a89b8c]/50 focus:border-[#c9a86c] focus:ring-[#c9a86c]/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#a89b8c] text-sm mb-2">Телефон</label>
                  <Input
                    type="tel"
                    placeholder="+7 (999) 999-99-99"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[#1a1612]/50 border-[#c9a86c]/20 text-[#f5f0e8] placeholder:text-[#a89b8c]/50 focus:border-[#c9a86c] focus:ring-[#c9a86c]/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#a89b8c] text-sm mb-2">Сообщение</label>
                  <Textarea
                    placeholder="Ваше сообщение..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-[#1a1612]/50 border-[#c9a86c]/20 text-[#f5f0e8] placeholder:text-[#a89b8c]/50 focus:border-[#c9a86c] focus:ring-[#c9a86c]/20 min-h-[120px]"
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#c9a86c] text-[#1a1612] hover:bg-[#e0c99a] py-6 font-semibold glow-gold-hover transition-all duration-300"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Отправка...
                    </span>
                  ) : submitted ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Отправлено!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Отправить сообщение
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="map-container">
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="aspect-[16/9] md:aspect-[21/9]">
              <iframe
                src="https://yandex.ru/map-widget/v1/-/CDX4zM~8"
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#c9a86c]" />
                <span className="text-[#f5f0e8]">Типографская улица, 9</span>
              </div>
              <a
                href="https://yandex.ru/maps/-/CDX4zM~8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#c9a86c] hover:text-[#e0c99a] transition-colors"
              >
                <span className="text-sm">Открыть в Яндекс.Картах</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-12 border-t border-[#c9a86c]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c9a86c] to-[#9a7b4a] flex items-center justify-center">
                <span className="text-[#1a1612] font-display font-bold text-lg">А</span>
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-[#f5f0e8]">Арарат</span>
                <p className="text-[#a89b8c] text-xs">Кафе армянской кухни</p>
              </div>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#hero" className="text-[#a89b8c] hover:text-[#c9a86c] transition-colors text-sm">Главная</a>
              <a href="#about" className="text-[#a89b8c] hover:text-[#c9a86c] transition-colors text-sm">О нас</a>
              <a href="#menu" className="text-[#a89b8c] hover:text-[#c9a86c] transition-colors text-sm">Меню</a>
              <a href="#gallery" className="text-[#a89b8c] hover:text-[#c9a86c] transition-colors text-sm">Галерея</a>
              <a href="#contacts" className="text-[#a89b8c] hover:text-[#c9a86c] transition-colors text-sm">Контакты</a>
            </div>

            {/* Copyright */}
            <div className="text-[#a89b8c] text-sm text-center md:text-right">
              <p>© 2024 Кафе «Арарат»</p>
              <p>Все права защищены</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
