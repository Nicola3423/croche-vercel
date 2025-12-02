import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Star, ArrowRight, Smile, ImageOff, Loader2, CheckCircle, MessageCircle, Instagram, Mail, Sparkles } from 'lucide-react';

// --- Configuração ---
const WHATSAPP_NUMBER = "5511999999999"; 

// --- Sistema de Toast ---
const ToastContext = React.createContext();
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const addToast = (message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => removeToast(id), 3000);
  };
  const removeToast = (id) => setToasts(prev => prev.filter(toast => toast.id !== id));
  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-24 right-4 z-[100] space-y-3">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className="flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl backdrop-blur-md border-2 bg-[#F1F8E9]/95 text-[#558B2F] border-[#DCEDC8]"
            >
              <CheckCircle size={20} />
              <span className="font-serif font-medium tracking-wide">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};

// --- Dados dos Produtos (Com flag isNew) ---
const products = [
  {
    id: 1,
    name: "Cardigan Flora",
    price: 289.90,
    category: "Para Vestir",
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=800&auto=format&fit=crop", 
    tag: "Lançamento",
    isNew: true // <--- NOVO
  },
  {
    id: 2,
    name: "Bolsa Boho",
    price: 159.90,
    originalPrice: 199.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
    tag: "Oferta",
    isNew: false
  },
  {
    id: 3,
    name: "Top Verão",
    price: 120.00,
    category: "Para Vestir",
    image: "", 
    tag: "Lançamento",
    isNew: true // <--- NOVO
  },
  {
    id: 4,
    name: "Ursinho Theo",
    price: 89.90,
    category: "Amigurumi",
    image: "https://images.unsplash.com/photo-1516238840914-94dfc0c873ae?q=80&w=800&auto=format&fit=crop",
    tag: null,
    isNew: false
  },
  {
    id: 5,
    name: "Bucket Hat",
    price: 79.90,
    originalPrice: 99.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=800&auto=format&fit=crop",
    tag: "Oferta",
    isNew: false
  },
  {
    id: 6,
    name: "Manta Decorativa",
    price: 210.00,
    category: "Decoração",
    image: "https://images.unsplash.com/photo-1545262274-72a393d25d04?q=80&w=800&auto=format&fit=crop",
    tag: "Lançamento",
    isNew: true // <--- NOVO
  }
];

// --- Componente: Smart Image ---
const SmartImage = ({ src, alt, className }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { addToast } = useToast();

  if (!src || hasError) {
    return (
      <div className={`flex flex-col items-center justify-center bg-[#F5F5F4] text-[#A1887F] ${className}`}>
        <ImageOff size={32} aria-hidden="true" className="opacity-50" />
        <span className="text-sm mt-2 font-serif italic">Imagem indisponível</span>
        <button 
          className="mt-2 text-xs font-bold text-craft-brown uppercase tracking-widest border-b border-craft-brown hover:text-craft-pink hover:border-craft-pink transition-colors"
          onClick={(e) => { 
            e.preventDefault(); 
            addToast("Solicitação enviada! Logo entraremos em contato.");
          }}
        >
          Pedir Foto
        </button>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEBE9] ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#EFEBE9]">
           <Loader2 className="animate-spin text-craft-brown/30" size={30} />
        </div>
      )}
      <img 
        src={src} 
        alt={alt}
        loading="lazy"
        width="400" 
        height="400"
        onLoad={() => setIsLoading(false)}
        onError={() => { setIsLoading(false); setHasError(true); }}
        className={`w-full h-full object-cover transition-all duration-1000 ${isLoading ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'}`}
      />
    </div>
  );
};

// --- Navbar Atualizada ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed w-full z-50 bg-craft-paper/95 backdrop-blur-md shadow-sm border-b border-craft-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-3">
            <div className="bg-craft-pink text-white p-2.5 rounded-full shadow-md rotate-3">
                <Smile size={24} aria-hidden="true" />
            </div>
            <div className="flex flex-col">
                <h1 className="font-hand text-3xl font-bold text-craft-dark leading-none">Fio a Fio</h1>
                <span className="text-[10px] uppercase tracking-[0.2em] text-craft-brown font-sans">Ateliê Criativo</span>
            </div>
          </div>

          <div className="hidden md:flex space-x-8 items-center text-craft-dark font-medium font-sans text-sm tracking-wide uppercase">
            <a href="#lancamentos" className="hover:text-craft-pink transition-colors relative group font-bold text-craft-pink">
                <Sparkles size={14} className="inline mr-1" /> Lançamentos
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-craft-pink transition-all group-hover:w-full"></span>
            </a>
            <a href="#catalogo" className="hover:text-craft-pink transition-colors relative group">
                Catálogo
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-craft-pink transition-all group-hover:w-full"></span>
            </a>
            <a href="#sobre" className="hover:text-craft-pink transition-colors relative group">
                Sobre
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-craft-pink transition-all group-hover:w-full"></span>
            </a>
            
            <a 
                href="#contato"
                className="bg-craft-dark text-white px-5 py-2.5 rounded-full hover:bg-craft-pink transition-all duration-300 shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
            >
              <MessageCircle size={18} /> Contato
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-craft-dark p-2 hover:bg-craft-brown/10 rounded-lg">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-craft-paper"
            >
              <div className="px-4 py-6 space-y-4 border-t border-craft-brown/10 font-serif text-center">
                <a href="#lancamentos" className="block text-xl text-craft-pink font-bold" onClick={() => setIsOpen(false)}>✨ Lançamentos</a>
                <a href="#catalogo" className="block text-xl text-craft-dark" onClick={() => setIsOpen(false)}>Catálogo</a>
                <a href="#sobre" className="block text-xl text-craft-dark" onClick={() => setIsOpen(false)}>Sobre</a>
                <a href="#contato" className="block text-xl text-craft-dark" onClick={() => setIsOpen(false)}>Contato</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

// --- Card de Produto ---
const ProductCard = ({ product, onToggleFavorite, isFavorited, darkTheme = false }) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const cardRef = useRef(null);
  const { addToast } = useToast();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setShouldLoad(true); observer.disconnect(); }
      }, { rootMargin: '200px' }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleFavorite = (e) => {
    e.preventDefault();
    onToggleFavorite(product.id);
    if (!isFavorited) addToast(`Você salvou ${product.name}! ❤️`);
  };

  const handleWhatsAppOrder = () => {
    const message = `Olá! Vi o lançamento *${product.name}* e quero encomendar.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <motion.article 
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
      className={`flex flex-col p-4 rounded-[2rem] transition-all duration-300 border relative group h-full ${
        darkTheme 
          ? 'bg-craft-dark/5 border-craft-paper/10 hover:bg-white hover:shadow-xl' 
          : 'bg-white shadow-sm hover:shadow-xl border-craft-brown/10'
      }`}
    >
      {product.isNew && (
        <motion.span 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-3 -right-2 bg-gradient-to-r from-craft-pink to-orange-400 text-white font-hand text-xl px-4 py-1 rounded-full shadow-md z-20 border-2 border-white flex items-center gap-1"
        >
          <Sparkles size={14} /> Novo
        </motion.span>
      )}

      <div className="aspect-square w-full rounded-[1.5rem] overflow-hidden bg-[#F5F5F4] mb-4 relative">
        {shouldLoad ? (
          <SmartImage src={product.image} alt={product.name} className="w-full h-full" />
        ) : <div className="w-full h-full bg-[#F5F5F4] animate-pulse" />}
      </div>

      <div className="flex-1 flex flex-col px-1 pb-1 text-center">
        <p className={`text-[10px] uppercase tracking-widest mb-2 font-bold ${darkTheme ? 'text-craft-brown/80' : 'text-craft-brown'}`}>
          {product.category}
        </p>
        <h3 className={`font-serif text-2xl font-bold mb-1 leading-tight ${darkTheme ? 'text-craft-dark' : 'text-craft-dark'}`}>
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4">
            <div className="flex justify-center items-center gap-3 mb-5">
                <span className={`font-bold text-2xl ${darkTheme ? 'text-craft-dark' : 'text-craft-dark'}`}>
                    R$ {product.price.toFixed(2)}
                </span>
                <button 
                    onClick={handleFavorite}
                    className={`p-2 rounded-full transition-all hover:bg-red-50 group-hover:scale-110 ${isFavorited ? 'text-red-400' : 'text-craft-brown/40 hover:text-red-400'}`}
                >
                    <Heart size={22} fill={isFavorited ? 'currentColor' : 'none'} />
                </button>
            </div>
            
            <button 
                onClick={handleWhatsAppOrder}
                className={`w-full border-2 font-bold py-3.5 rounded-full transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-2 ${
                  darkTheme
                    ? 'bg-craft-dark text-white border-craft-dark hover:bg-craft-pink hover:border-craft-pink'
                    : 'bg-white border-craft-dark text-craft-dark hover:bg-[#25D366] hover:border-[#25D366] hover:text-white'
                }`}
            >
                <MessageCircle size={18} /> Encomendar
            </button>
        </div>
      </div>
    </motion.article>
  );
};

// --- App Principal ---
function App() {
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => { setTimeout(() => setIsLoading(false), 1000); }, []);

  const toggleFavorite = (productId) => {
    setFavorites(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
  };

  const categories = ['all', ...new Set(products.map(p => p.category))];
  const filteredProducts = selectedCategory === 'all' ? products : products.filter(p => p.category === selectedCategory);
  
  // Filtra apenas lançamentos
  const newArrivals = products.filter(p => p.isNew);

  return (
    <ToastProvider>
      <div className="bg-craft-paper bg-paper-texture min-h-screen font-sans text-craft-dark">
        <Navbar />
        
        <main>
          {/* Hero */}
          <section className="relative pt-36 pb-16 px-4 overflow-hidden">
              <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
                  <span className="inline-block bg-[#E8F5E9] text-[#2E7D32] px-4 py-1.5 rounded-full text-xs font-bold mb-6 border border-[#A5D6A7] uppercase">
                    🌿 Artesanal & Exclusivo
                  </span>
                  <h2 className="font-hand text-craft-dark mb-6 transform -rotate-2 leading-[1.1]" style={{ fontSize: "clamp(3.5rem, 8vw, 6rem)" }}>
                    Crochê com Alma
                  </h2>
                  <p className="font-serif text-lg text-craft-brown max-w-2xl mx-auto italic mb-10">
                    "Do fio ao afeto. Descubra peças que contam histórias."
                  </p>
                  <button 
                    onClick={() => document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-craft-pink text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-craft-pink/30 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2"
                  >
                    Ver Novidades <ArrowRight size={20} />
                  </button>
              </div>
          </section>

          {/* --- SEÇÃO DE LANÇAMENTOS (NOVA) --- */}
          <section id="lancamentos" className="py-20 px-4 relative">
             {/* Fundo decorativo diferenciado */}
             <div className="absolute inset-0 bg-[#D7CCC8]/20 skew-y-3 transform origin-top-left -z-10 rounded-[3rem]"></div>

             <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                  <div>
                    <span className="text-craft-pink font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                      <Sparkles size={16} /> Acabaram de sair do forno
                    </span>
                    <h3 className="font-hand text-5xl text-craft-dark mt-2">Últimos Lançamentos</h3>
                  </div>
                  <div className="hidden md:block w-32 h-1 bg-craft-dark/10 rounded-full"></div>
                </div>

                <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {newArrivals.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product}
                      onToggleFavorite={toggleFavorite}
                      isFavorited={favorites.includes(product.id)}
                      darkTheme={true} // Estilo especial para lançamentos
                    />
                  ))}
                </div>
             </div>
          </section>

          {/* Catálogo Geral */}
          <section id="catalogo" className="bg-white py-24 px-4 relative mt-20 rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="font-hand text-5xl text-craft-dark mb-3">Catálogo Completo</h3>
                  
                  {/* Filtros */}
                  <div className="flex gap-3 justify-center flex-wrap mt-8">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-6 py-2 rounded-full font-medium transition-all text-sm uppercase tracking-wide border ${
                          selectedCategory === cat
                            ? 'bg-craft-pink text-white border-craft-pink shadow-md transform scale-105'
                            : 'bg-white text-craft-brown border-craft-brown/20 hover:border-craft-pink hover:text-craft-pink'
                        }`}
                      >
                        {cat === 'all' ? 'Ver Tudo' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
                  {isLoading ? (
                    <div className="col-span-full text-center py-20"><Loader2 className="animate-spin mx-auto text-craft-pink" /></div>
                  ) : (
                    <AnimatePresence mode='popLayout'>
                      {filteredProducts.map(product => (
                        <ProductCard 
                          key={product.id} 
                          product={product}
                          onToggleFavorite={toggleFavorite}
                          isFavorited={favorites.includes(product.id)}
                        />
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </div>
          </section>

          {/* Footer */}
          <footer id="contato" className="bg-craft-dark text-craft-paper pt-32 pb-12 text-center px-4 -mt-10">
              <div className="max-w-lg mx-auto mb-12">
                  <Smile size={40} className="mx-auto mb-6 text-craft-pink" />
                  <h4 className="font-hand text-4xl mb-4">Vamos criar algo único?</h4>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#1ebc57] transition-colors">
                        <MessageCircle size={20} /> WhatsApp
                    </a>
                    <a href="#" className="flex items-center justify-center gap-2 bg-white/10 text-white px-6 py-3 rounded-xl font-bold hover:bg-craft-pink transition-colors">
                        <Instagram size={20} /> Instagram
                    </a>
                  </div>
              </div>
              <p className="text-white/20 text-xs tracking-widest uppercase">© 2024 Ateliê Fio a Fio.</p>
          </footer>
        </main>
      </div>
    </ToastProvider>
  );
}

export default App;