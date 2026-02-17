 import React, { useState, useEffect } from 'react';

// ==========================================
// 1. DUMMY DATA & DICTIONARY
// ==========================================
const dictionary = {
  en: {
    home: 'Home', india: 'India', world: 'World', politics: 'Politics', sports: 'Sports', business: 'Business', tech: 'Tech', contact: 'Contact',
    trending: 'Trending', readMore: 'Read More', latestNews: 'Latest News',
    aboutTitle: 'About Us', aboutText: 'DG News delivers fast, reliable, and premium journalism directly to your screen. We cover breaking news, deep analysis, and live updates across the globe.',
    servicesTitle: 'Our Services', breakingNews: 'Breaking News', liveUpdates: 'Live Updates', trustedJournalism: 'Trusted Journalism',
    copyright: '© 2026 DG News. All rights reserved.',
    searchPlaceholder: 'Search news...'
  },
  hi: {
    home: 'होम', india: 'भारत', world: 'विश्व', politics: 'राजनीति', sports: 'खेल', business: 'व्यापार', tech: 'तकनीक', contact: 'संपर्क',
    trending: 'ट्रेंडिंग', readMore: 'और पढ़ें', latestNews: 'ताज़ा ख़बरें',
    aboutTitle: 'हमारे बारे में', aboutText: 'डीजी न्यूज़ सीधे आपकी स्क्रीन पर तेज़, विश्वसनीय और प्रीमियम पत्रकारिता प्रदान करता है। हम दुनिया भर में ब्रेकिंग न्यूज़, गहन विश्लेषण और लाइव अपडेट कवर करते हैं।',
    servicesTitle: 'हमारी सेवाएँ', breakingNews: 'ब्रेकिंग न्यूज़', liveUpdates: 'लाइव अपडेट', trustedJournalism: 'विश्वसनीय पत्रकारिता',
    copyright: '© 2026 डीजी न्यूज़. सर्वाधिकार सुरक्षित।',
    searchPlaceholder: 'खबरें खोजें...'
  }
};

// General News Data (Used for Slider & Trending Bar)
const newsData = {
  en: [
    { id: 1, title: "Global markets rally as inflation fears ease", desc: "Stock exchanges across Asia and Europe see significant gains following positive economic data.", category: "Business", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80" },
    { id: 2, title: "Championship finals: Underdog team takes the trophy", desc: "In a stunning upset, the local favorites were defeated in the final minutes of the match.", category: "Sports", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1000&q=80" },
    { id: 3, title: "Breakthrough in quantum computing announced", desc: "Scientists claim quantum supremacy with a new processor capable of complex calculations.", category: "Tech", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80" },
    { id: 4, title: "Prime Minister calls for early elections", desc: "Political landscape shifts as the ruling party seeks a fresh mandate from the people.", category: "Politics", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80" },
    { id: 5, title: "UN Summit addresses urgent climate goals", desc: "World leaders gather to pledge stricter emissions cuts before the 2030 deadline.", category: "World", image: "https://images.unsplash.com/photo-1611273426858-450d8e81430e?auto=format&fit=crop&w=1000&q=80" },
  ],
  hi: [
    { id: 1, title: "महंगाई का डर कम होने से वैश्विक बाजारों में तेजी", desc: "सकारात्मक आर्थिक आंकड़ों के बाद एशिया और यूरोप के शेयर बाजारों में उल्लेखनीय बढ़त देखी गई।", category: "व्यापार", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80" },
    { id: 2, title: "चैंपियनशिप फाइनल: कमजोर टीम ने ट्रॉफी जीती", desc: "एक आश्चर्यजनक उलटफेर में, स्थानीय पसंदीदा टीम मैच के अंतिम मिनटों में हार गई।", category: "खेल", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1000&q=80" },
    { id: 3, title: "क्वांटम कंप्यूटिंग में बड़ी सफलता की घोषणा", desc: "वैज्ञानिकों ने जटिल गणनाओं में सक्षम एक नए प्रोसेसर के साथ क्वांटम सर्वोच्चता का दावा किया है।", category: "तकनीक", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80" },
    { id: 4, title: "प्रधानमंत्री ने जल्द चुनाव कराने का आह्वान किया", desc: "राजनीतिक परिदृश्य बदल गया है क्योंकि सत्तारूढ़ दल लोगों से नया जनादेश चाहता है।", category: "राजनीति", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80" },
    { id: 5, title: "संयुक्त राष्ट्र शिखर सम्मेलन में तत्काल जलवायु लक्ष्यों पर चर्चा", desc: "2030 की समय सीमा से पहले सख्त उत्सर्जन कटौती का संकल्प लेने के लिए विश्व नेता एकत्र हुए।", category: "विश्व", image: "https://images.unsplash.com/photo-1611273426858-450d8e81430e?auto=format&fit=crop&w=1000&q=80" },
  ]
};

// Specific Images for Each Category Section
const categoryImages = {
  business: [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" 
  ],
  sports: [
    "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=600&q=80" 
  ],
  tech: [
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80" 
  ],
  india: [
    "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1592632721892-93003066379b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80" 
  ],
  world: [
    "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80" 
  ]
};

// ==========================================
// 2. SUB-COMPONENTS
// ==========================================

const Header = ({ lang, setLang, darkMode, setDarkMode, dict }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); 
  const navLinks = ['home', 'india', 'world', 'politics', 'sports', 'business', 'tech', 'contact'];

  return (
    <header className={`sticky top-0 z-50 w-full shadow-md transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white border-b border-gray-800' : 'bg-white text-black'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer z-20">
            <span className="text-3xl font-extrabold tracking-tighter text-red-600">DG<span className={darkMode ? 'text-white' : 'text-black'}>NEWS</span></span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-6 items-center font-medium">
            {navLinks.map((link) => (
              <a key={link} href={`#${link}`} className="hover:text-red-600 transition-colors uppercase text-sm tracking-wide">
                {dict[link]}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4 z-20">
            
            {/* Desktop Search - ALWAYS WHITE */}
            <div className="hidden lg:flex items-center">
                {isSearchOpen && (
                    <input 
                        type="text" 
                        placeholder={dict.searchPlaceholder}
                        className={`mr-2 px-2 py-1 rounded-md border text-sm focus:outline-none focus:border-red-500 transition-all w-40 bg-white border-gray-300 text-gray-800`}
                    />
                )}
                <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
            </div>

            {/* Language Toggle - ALWAYS WHITE */}
             <button 
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className={`px-2 py-1 rounded-md text-xs font-bold border transition bg-white text-black border-gray-300 hover:bg-gray-100 shadow-sm`}
             >
                {lang === 'en' ? 'हिंदी' : 'ENG'}
             </button>
             
            <button 
                onClick={() => setDarkMode(!darkMode)} 
                className="p-2 rounded-full hover:bg-red-600 hover:text-white transition duration-300"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className={`lg:hidden absolute top-16 left-0 w-full shadow-lg border-t ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="px-4 pt-4 pb-4 space-y-2">
            
            {/* Mobile Search Input - ALWAYS WHITE */}
            <div className="mb-4 relative">
                <input 
                    type="text" 
                    placeholder={dict.searchPlaceholder}
                    className={`w-full px-3 py-2 pl-10 rounded-md border text-sm focus:outline-none focus:border-red-500 bg-white border-gray-300 text-gray-800`}
                />
                 <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 absolute left-3 top-2.5 text-gray-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>

            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium uppercase ${darkMode ? 'text-gray-200 hover:bg-gray-800 hover:text-red-500' : 'text-gray-800 hover:bg-gray-100 hover:text-red-600'}`}
              >
                {dict[link]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const TrendingBar = ({ news, dict }) => {
  return (
    <div className="bg-red-600 text-white w-full overflow-hidden relative z-30">
      <div className="max-w-7xl mx-auto flex items-center">
        <div className="px-4 py-2 bg-red-700 font-bold whitespace-nowrap flex-shrink-0">
          {dict.trending}
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {news.map((item) => (
              <span key={item.id} className="mx-6 text-sm cursor-pointer hover:underline">
                <span className="font-bold mr-2">•</span>{item.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const NewsCard = ({ article, darkMode }) => {
  return (
    <div className={`group cursor-pointer rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-1 flex flex-col h-full ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="relative overflow-hidden h-48 flex-shrink-0 bg-gray-200">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider shadow-md">
          {article.category}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className={`font-bold text-lg leading-tight mb-2 group-hover:text-red-500 transition-colors line-clamp-2 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          {article.title}
        </h3>
        <p className={`text-sm line-clamp-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {article.desc}
        </p>
      </div>
    </div>
  );
};

const Hero = ({ news, darkMode, dict }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === news.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [news.length]);

  if (!news || news.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col lg:flex-row gap-6">
      {/* Image Slider */}
      <div className="w-full lg:w-2/3 relative rounded-2xl overflow-hidden shadow-xl group h-[300px] sm:h-[400px] md:h-[500px] cursor-pointer bg-gray-300">
        {news.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-10 w-full text-white">
              <span className="bg-red-600 text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded uppercase mb-2 sm:mb-3 inline-block shadow-md">
                {slide.category}
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold mb-1 sm:mb-2 leading-tight group-hover:text-gray-200 transition-colors line-clamp-2">{slide.title}</h2>
              <p className="text-xs sm:text-sm md:text-lg text-gray-300 line-clamp-2">{slide.desc}</p>
            </div>
          </div>
        ))}
        {/* Nav Buttons */}
        <button onClick={() => setCurrent(current === 0 ? news.length - 1 : current - 1)} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all z-20">◀</button>
        <button onClick={() => setCurrent(current === news.length - 1 ? 0 : current + 1)} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-2 sm:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all z-20">▶</button>
      </div>

      {/* Latest News Sidebar */}
      <div className={`w-full lg:w-1/3 flex flex-col rounded-2xl overflow-hidden shadow-xl border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} h-[400px] md:h-[500px]`}>
        <div className="bg-red-600 p-3 sm:p-4 text-white font-bold text-lg sm:text-xl uppercase tracking-wider flex items-center justify-between shadow-md z-10">
          {dict.latestNews}
          <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 custom-scrollbar">
          {news.map((item) => (
            <div key={item.id} className={`group cursor-pointer flex gap-3 pb-4 border-b last:border-0 last:pb-0 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="w-20 sm:w-24 h-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                 <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="flex flex-col justify-center">
                <h4 className={`text-sm font-bold line-clamp-2 group-hover:text-red-500 transition-colors ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>{item.title}</h4>
                <p className={`text-xs mt-1 font-medium ${darkMode ? 'text-red-400' : 'text-red-600'}`}>{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ dict }) => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-10 md:py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          <div>
            <span className="text-3xl font-extrabold tracking-tighter text-red-600 mb-4 block cursor-pointer">DG<span className="text-white">NEWS</span></span>
            <p className="text-sm text-gray-400 leading-relaxed pr-0 md:pr-6">{dict.aboutText} <br />
            <a href="#" className="text-gray-600 hover:text-red-600 active:text-red-700 transition-colors duration-200 block mt-4">
              BDA 96 C Maa Hinglaj Sewa Sansthan,<br />Hitech Publication, Shivaji Nagar,<br />Bhopal, Madhya Pradesh 462016
            </a>
            </p>
          </div>
          <div className="flex flex-col space-y-2">
            <h4 className="text-white font-bold mb-3 uppercase tracking-wider">{dict.home}</h4>
            {['india', 'world', 'business', 'tech'].map(link => (
              <a key={link} href={`#${link}`} className="hover:text-red-500 transition-colors capitalize text-sm">{dict[link]}</a>
            ))}
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider">{dict.contact}</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all hover:-translate-y-1 shadow-lg text-gray-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-black hover:text-white transition-all hover:-translate-y-1 shadow-lg text-gray-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.006 3.916H5.078z"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg text-gray-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-all hover:-translate-y-1 shadow-lg text-gray-400"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          {dict.copyright}
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// 3. MAIN APP COMPONENT
// ==========================================

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en'); 

  const currentNews = newsData[lang];
  const dict = dictionary[lang];
  
  const categories = [dict.india, dict.world, dict.sports, dict.business, dict.tech];

  const getCategoryKey = (localizedName) => {
    if (localizedName === dict.india) return 'india';
    if (localizedName === dict.world) return 'world';
    if (localizedName === dict.business) return 'business';
    if (localizedName === dict.tech) return 'tech';
    if (localizedName === dict.sports) return 'sports';
    return 'business'; 
  };

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#111827' : '#f9fafb';
  }, [darkMode]);

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 font-sans ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      <Header lang={lang} setLang={setLang} darkMode={darkMode} setDarkMode={setDarkMode} dict={dict} />
      <TrendingBar news={currentNews} dict={dict} />
      
      <main>
        <Hero news={currentNews} darkMode={darkMode} dict={dict} />

        {/* Category Grids Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 md:space-y-16">
          {categories.map((cat, index) => {
            const catKey = getCategoryKey(cat);
            const catImages = categoryImages[catKey];

            return (
            <div key={index} id={catKey}>
              <div className="flex items-center justify-between mb-6 border-b pb-2 border-gray-300 dark:border-gray-700">
                <h2 className={`text-xl sm:text-2xl font-extrabold uppercase border-l-4 border-red-600 pl-3 leading-none ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {cat}
                </h2>
                <span className="text-red-600 text-xs sm:text-sm font-bold hover:underline cursor-pointer">{dict.readMore} »</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[0, 1, 2, 3].map((imgIndex) => (
                  <NewsCard 
                    key={imgIndex} 
                    article={{
                        id: `dummy-${catKey}-${imgIndex}`,
                        title: `${cat} Headline ${imgIndex + 1}: Major Event Occurs`,
                        desc: `A brief description of the important news event happening in the world of ${cat}. Read full story for details.`,
                        category: cat,
                        image: catImages[imgIndex % catImages.length]
                    }} 
                    darkMode={darkMode} 
                  />
                ))}
              </div>
            </div>
          );
          })}
        </section>

        {/* About & Services Section */}
        <section className={`py-12 md:py-16 mt-10 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h2 className={`text-2xl sm:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-wide ${darkMode ? 'text-white' : 'text-gray-900'}`}>{dict.aboutTitle}</h2>
            <p className={`text-base sm:text-lg md:text-xl leading-relaxed mb-12 sm:mb-16 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {dict.aboutText}
            </p>
            
            <h3 className={`text-xl sm:text-2xl font-bold mb-6 sm:mb-8 uppercase tracking-wide ${darkMode ? 'text-white' : 'text-gray-900'}`}>{dict.servicesTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
               {[
                 { title: dict.breakingNews, icon: '⚡' },
                 { title: dict.liveUpdates, icon: '🔴' },
                 { title: dict.trustedJournalism, icon: '🛡️' }
               ].map((service, i) => (
                 <div key={i} className={`p-6 sm:p-8 rounded-2xl border shadow-sm hover:border-red-500 hover:shadow-md transition-all duration-300 hover:-translate-y-1 ${darkMode ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-800'}`}>
                   <span className="text-3xl sm:text-4xl mb-3 sm:mb-4 block">{service.icon}</span>
                   <h4 className="font-bold text-base sm:text-lg">{service.title}</h4>
                 </div>
               ))}
            </div>
          </div>
        </section>
      </main>

      <Footer dict={dict} />
    </div>
  );
}