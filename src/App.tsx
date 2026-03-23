/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Info, ChevronRight, MessageSquare, Phone, Mail, MapPin, Snowflake, Truck, ShieldCheck, Check, ArrowRight, Coffee, Building2, UtensilsCrossed, Store, PartyPopper, Fish } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body relative overflow-x-hidden">
      {/* Header */}
      <header className="w-full bg-white z-50 sticky top-0 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="mr-2 md:mr-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="#009ce3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 md:w-12 md:h-12 animate-[spin_10s_linear_infinite]">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="#e3f4fb" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
                <path d="M7.5 4.21l4.5 2.6 4.5-2.6" />
                <path d="M7.5 19.79V14.6L3 12" />
                <path d="M21 12l-4.5 2.6v5.19" />
              </svg>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-heading font-black text-[#1b4b8f] text-2xl md:text-[32px] leading-[0.9] tracking-tight">Egebuzz</span>
              <span className="font-heading font-semibold text-[#009ce3] text-[8px] md:text-[10px] tracking-[0.25em] mt-1">Premium Buz</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { name: 'Kurumsal', href: '#kurumsal' },
              { name: 'Ürünlerimiz', href: '#urunlerimiz' },
              { name: 'İletişim', href: '#iletisim' }
            ].map((item) => (
              <a key={item.name} href={item.href} className="font-heading font-semibold text-[15px] text-[#2A3B5C] hover:text-[#009ce3] transition-colors">
                {item.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <a href="#iletisim" className="bg-[#1b82c6] hover:bg-blue-600 text-white font-heading font-bold text-xs md:text-sm px-4 py-2 md:px-6 md:py-2.5 rounded transition-colors whitespace-nowrap">
              Sipariş Ver
            </a>
          </div>
        </div>
      </header>

      {/* Announcement Banner */}
      <div className="w-full bg-[#e3f4fb] pt-6 pb-5 relative z-40">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-center text-center">
          <Info className="w-5 h-5 text-[#009ce3] mb-2 sm:mb-0 sm:mr-3 flex-shrink-0" />
          <p className="font-heading font-semibold text-[#1b4b8f] text-sm md:text-[15px]">
            Egebuzz artık tüm Ege Bölgesi'nde hizmetinizde! Toptan ve perakende siparişleriniz için bize ulaşın.
            <a href="#iletisim" className="text-[#009ce3] hover:text-blue-600 mt-1 sm:mt-0 sm:ml-2 inline-flex items-center whitespace-nowrap">
              İletişime Geç <ChevronRight className="w-4 h-4 ml-0.5" />
            </a>
          </p>
        </div>
        
      </div>

      {/* Hero Section */}
      <div className="relative w-full h-[600px] lg:h-[700px] overflow-hidden">
        {/* Top wavy effect (from banner) */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 30" preserveAspectRatio="none" className="w-full h-[15px] md:h-[25px] block">
            <path d="M0,15 C150,0 250,30 450,20 C650,10 800,30 1000,15 C1200,0 1350,25 1440,15 V0 H0 V15 Z" fill="#e3f4fb" />
          </svg>
        </div>

        {/* Background Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop")',
          }}
        />
        
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-white/95 via-white/85 to-white/60 md:to-transparent z-0"></div>
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-24">
            <div className="max-w-2xl mt-4 pb-16 md:pb-0 md:mt-0">
              <h1 className="font-heading font-black text-[#1b4b8f] text-4xl md:text-6xl lg:text-[72px] leading-[1.1] tracking-tight mb-4 md:mb-6 drop-shadow-sm">
                En İyisi,<br />
                En Serini: Egebuzz
              </h1>
              <p className="font-body text-[#2f4366] text-base md:text-[19px] leading-relaxed mb-8 md:mb-10 font-semibold max-w-xl">
                Kristal berraklığında, birinci sınıf buzlarımızla tanışın. İster işletmeniz için toptan, ister etkinlikleriniz için perakende... Egebuzz kalitesiyle serinleyin.
              </p>
              <a href="#iletisim" className="inline-block bg-[#1b82c6] hover:bg-blue-600 text-white font-heading font-bold text-sm md:text-[15px] px-6 md:px-8 py-3 md:py-3.5 rounded transition-colors shadow-lg">
                Hemen Sipariş Ver
              </a>
            </div>
          </div>
        </div>

        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Logo Belt */}
      <div className="bg-white pt-8 pb-16 md:pt-12 md:pb-20 relative z-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-8 md:mb-12">
            <p className="font-heading font-bold text-[#1b4b8f] text-sm md:text-base tracking-widest uppercase">Güvenilir İş Ortaklarımız</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-items-center opacity-70">
            {[
              { icon: Coffee, text: "Kafe & Restoran" },
              { icon: Building2, text: "Otel Zincirleri" },
              { icon: UtensilsCrossed, text: "Catering" },
              { icon: Store, text: "Süpermarketler" },
              { icon: PartyPopper, text: "Organizasyon" },
              { icon: Fish, text: "Su Ürünleri" },
            ].map((partner, index) => (
              <div key={index} className="flex flex-col items-center gap-3 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer">
                <partner.icon className="w-8 h-8 md:w-10 md:h-10 text-[#1b4b8f]" />
                <span className="font-heading font-bold text-sm md:text-base text-[#2f4366] text-center">{partner.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#f8fafc" />
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <section id="kurumsal" className="py-20 bg-slate-50 relative z-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-[#1b4b8f] text-4xl md:text-5xl mb-4">Neden Egebuzz?</h2>
            <p className="font-body text-[#2f4366] text-lg max-w-2xl mx-auto">Sektördeki tecrübemiz ve kalite anlayışımızla, ihtiyacınız olan her an yanınızdayız.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: Snowflake, title: 'Kristal Berraklık', desc: 'Özel arıtma sistemlerimizden geçen saf su ile üretilen, kokusuz ve uzun süre dayanan kristal buzlar.' },
              { icon: Truck, title: 'Hızlı Teslimat', desc: 'Geniş araç filomuzla Ege Bölgesi\'nin her noktasına 7/24 kesintisiz ve zamanında teslimat garantisi.' },
              { icon: ShieldCheck, title: 'Hijyenik Üretim', desc: 'El değmeden, tam otomatik makinelerde, uluslararası gıda güvenliği standartlarına uygun üretim.' }
            ].map((feature, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center p-8 rounded-2xl hover:shadow-xl transition-all duration-300 overflow-hidden group">
                {/* Solid Background */}
                <div className="absolute inset-0 bg-[#e3f4fb] z-0"></div>
                
                {/* Image Background with Opacity */}
                <div 
                  className="absolute inset-0 z-0 opacity-15 group-hover:opacity-25 transition-opacity duration-500 bg-cover bg-center"
                  style={{ backgroundImage: `url('https://storage.googleapis.com/aistudio-user-content-prod-us-central1/project-39580720352/f2a32c69-f1d2-45a7-9372-9214774618e4/image.png')` }}
                ></div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#1b82c6] rounded-full flex items-center justify-center mb-6 text-white shadow-md group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-[#1b4b8f] text-xl mb-3">{feature.title}</h3>
                  <p className="font-body text-[#2f4366] leading-relaxed font-medium">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 bg-white relative z-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#e3f4fb] rounded-3xl transform -rotate-3 z-0"></div>
                <img src="https://images.unsplash.com/photo-1583301078516-163259b10606?q=80&w=2070&auto=format&fit=crop" alt="Egebuzz Üretim Tesisi" className="relative z-10 rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[500px]" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
              <h2 className="font-heading font-black text-[#1b4b8f] text-3xl md:text-5xl mb-6 tracking-tight">Ege'nin En Serin Hikayesi</h2>
              <p className="font-body text-[#2f4366] text-base md:text-lg mb-6 leading-relaxed">
                Egebuzz olarak, Ege Bölgesi'nin sıcak yaz günlerinde ve işletmelerin yoğun temposunda ihtiyaç duyduğu yüksek kaliteli buzu üretmek için yola çıktık. Modern tesislerimizde, el değmeden ve tam otomatik makinelerle ürettiğimiz buzlarımızla sektörde fark yaratıyoruz.
              </p>
              <p className="font-body text-[#2f4366] text-base md:text-lg mb-8 leading-relaxed">
                Amacımız sadece buz satmak değil; restoranlardan otellere, kafelerden organizasyon şirketlerine kadar tüm iş ortaklarımıza güvenilir, kesintisiz ve hijyenik bir çözüm ortaklığı sunmaktır.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Gelişmiş Ters Osmoz (RO) Su Arıtma Sistemi',
                  'El Değmeden Tam Otomatik Paketleme',
                  'Geniş ve Kesintisiz Dağıtım Ağı',
                  '7/24 Müşteri Memnuniyeti Odaklı Hizmet'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="bg-[#e3f4fb] p-1.5 rounded-full text-[#009ce3] flex-shrink-0">
                      <Check className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <span className="font-body font-semibold text-[#2f4366] text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#iletisim" className="inline-flex items-center gap-2 font-heading font-bold text-[#009ce3] hover:text-[#1b4b8f] transition-colors text-base md:text-lg">
                Bizimle İletişime Geçin <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* Products Section */}
      <section id="urunlerimiz" className="py-24 bg-slate-50 relative z-30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading font-black text-[#1b4b8f] text-4xl md:text-5xl mb-4">Ürünlerimiz</h2>
            <p className="font-body text-[#2f4366] text-lg max-w-2xl mx-auto">Farklı ihtiyaçlara yönelik, yüksek standartlarda üretilmiş buz çeşitlerimiz.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Küp Buz', img: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=1000&auto=format&fit=crop', desc: 'Kokteyller, meşrubatlar ve günlük kullanım için ideal, yavaş eriyen standart küp buzlar.' },
              { name: 'Kırık Buz', img: 'https://images.unsplash.com/photo-1578664182434-1100529d3326?q=80&w=1000&auto=format&fit=crop', desc: 'Balık reyonları, soğuk büfeler ve hızlı soğutma gerektiren özel sunumlar için ince kırılmış buz.' },
              { name: 'Kuru Buz', img: 'https://images.unsplash.com/photo-1626202452796-015886918801?q=80&w=1000&auto=format&fit=crop', desc: 'Endüstriyel soğutma, medikal taşımacılık ve özel etkinliklerde görsel şölen için kuru buz.' }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-xl group flex flex-col">
                <div className="h-64 overflow-hidden relative">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-6 font-heading font-bold text-white text-2xl">{product.name}</h3>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="font-body text-[#2f4366] mb-6 flex-1">{product.desc}</p>
                  <a href="#iletisim" className="text-[#009ce3] font-bold inline-flex items-center hover:text-[#1b4b8f] transition-colors">
                    Sipariş Ver <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#e3f4fb" />
          </svg>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" className="py-24 bg-[#e3f4fb] relative z-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-10 md:p-16 bg-[#1b4b8f] text-white">
              <h2 className="font-heading font-black text-3xl md:text-4xl mb-6">Bize Ulaşın</h2>
              <p className="font-body text-blue-100 mb-10 text-lg">
                Toptan ve perakende buz siparişleriniz, fiyat teklifi veya sorularınız için bizimle iletişime geçebilirsiniz.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 mr-4 mt-1 text-blue-200" />
                  <div>
                    <h4 className="font-bold text-lg">Telefon</h4>
                    <p className="text-blue-100">0850 123 45 67</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 mr-4 mt-1 text-blue-200" />
                  <div>
                    <h4 className="font-bold text-lg">E-posta</h4>
                    <p className="text-blue-100">info@egebuzz.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 mr-4 mt-1 text-blue-200" />
                  <div>
                    <h4 className="font-bold text-lg">Adres</h4>
                    <p className="text-blue-100">Atatürk Organize Sanayi Bölgesi<br />Çiğli, İzmir</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 p-10 md:p-16">
              <h3 className="font-heading font-bold text-[#1b4b8f] text-2xl mb-6">Sipariş Formu</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-[#2f4366] mb-1">Adınız Soyadınız</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#009ce3] focus:border-transparent outline-none transition-all" placeholder="Adınız Soyadınız" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2f4366] mb-1">Telefon Numaranız</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#009ce3] focus:border-transparent outline-none transition-all" placeholder="05XX XXX XX XX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2f4366] mb-1">İhtiyacınız Olan Ürün</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#009ce3] focus:border-transparent outline-none transition-all bg-white">
                    <option>Küp Buz</option>
                    <option>Kırık Buz</option>
                    <option>Kuru Buz</option>
                    <option>Diğer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2f4366] mb-1">Mesajınız</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#009ce3] focus:border-transparent outline-none transition-all resize-none" placeholder="Sipariş detayı veya mesajınız..."></textarea>
                </div>
                <button type="submit" className="w-full bg-[#1b4b8f] hover:bg-blue-900 text-white font-bold py-4 rounded-lg transition-colors mt-4">
                  Gönder
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom wavy effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[20px] md:h-[40px] block">
            <path d="M0,20 C150,40 250,0 450,15 C650,30 800,0 1000,20 C1200,40 1350,10 1440,20 V40 H0 V20 Z" fill="#1b4b8f" />
          </svg>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1b4b8f] text-white py-10 relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="flex items-center justify-center mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2 animate-[spin_10s_linear_infinite]">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" fill="#1b82c6" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
              <path d="M7.5 4.21l4.5 2.6 4.5-2.6" />
              <path d="M7.5 19.79V14.6L3 12" />
              <path d="M21 12l-4.5 2.6v5.19" />
            </svg>
            <span className="font-heading font-black text-2xl tracking-tight">Egebuzz</span>
          </div>
          <p className="text-blue-200 mb-6">Ege Bölgesi'nin en serin, en kaliteli buz tedarikçisi.</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-blue-200 hover:text-white transition-colors">Facebook</a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors">Twitter</a>
          </div>
          <div className="border-t border-blue-800 pt-8 text-sm text-blue-300">
            &copy; {new Date().getFullYear()} Egebuzz. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <a href="#iletisim" className="fixed bottom-6 right-6 w-14 h-14 bg-[#2f4366] rounded-full flex items-center justify-center shadow-2xl hover:bg-blue-900 transition-colors z-50">
        <MessageSquare className="w-6 h-6 text-white fill-white" />
      </a>
    </div>
  );
}
