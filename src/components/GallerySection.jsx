import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_IMAGES } from '../data/salonData';
import { Image as ImageIcon, Sparkles, X, Maximize2, MessageCircle } from 'lucide-react';
import { FadeIn, TiltCard, MagneticButton } from './motion/MotionWrapper';

export default function GallerySection({ lang, openBooking }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Featured', 'Bridal', 'Party Makeover', 'Hair Care', 'Skin Spa', 'Nail Care'];

  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 relative z-10 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-amber-500/40 text-amber-900 text-xs font-bold uppercase tracking-widest mb-4 bg-white shadow-sm">
              <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'en' ? 'Portfolio & Transformations' : 'আমাদের কাজের গ্যালারি'}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              {lang === 'en' ? (
                <>Visual <span className="gold-gradient-text italic">Masterpieces & Artistry</span></>
              ) : (
                <>আমাদের সেরা কিছু <span className="gold-gradient-text italic font-normal">ব্রাইডাল ও মেকওভার লুক</span></>
              )}
            </h2>

            <p className="text-slate-700 text-xs sm:text-base font-normal">
              {lang === 'en'
                ? 'Browse our real portfolio of brides, hair keratin transformations, skin glow therapies, and bespoke nail extensions.'
                : 'আমাদের কনেদের রিয়েল ছবি, হেয়ার কেরাটিন রেজাল্ট, স্কিন থেরাপি এবং নেইল এক্সটেনশনের পোর্টফোলিও দেখুন।'}
            </p>
          </div>
        </FadeIn>

        {/* Categories with Framer Motion layoutId Morphing */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 sm:pb-6 mb-8 sm:mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="relative px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border border-amber-500/25 bg-white shadow-sm"
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeGalleryCategoryBg"
                  className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 rounded-full shadow-md shadow-amber-900/20"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}
              <span className={`relative z-10 ${activeCategory === cat ? 'text-white font-extrabold drop-shadow-sm' : 'text-slate-800 hover:text-amber-900'}`}>
                {cat}
              </span>
            </button>
          ))}
        </div>

        {/* Gallery Image Grid with Layout Morphing */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedImage(img)}
              >
                <TiltCard maxTilt={8} className="relative aspect-square glass-panel border border-amber-500/30 group cursor-pointer shadow-md bg-white">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 sm:p-4 flex flex-col justify-between">
                    <span className="self-end p-1.5 rounded-full bg-white/20 backdrop-blur-md text-amber-300 border border-white/30">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 block">
                        {img.category}
                      </span>
                      <h3 className="font-serif text-xs sm:text-sm font-bold text-white line-clamp-1">
                        {img.title}
                      </h3>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal with AnimatePresence */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative z-10 max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-amber-500/40 shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-slate-100 text-slate-700 hover:text-amber-900 border border-slate-300 shadow-md"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Image Box */}
              <div className="md:w-3/5 bg-slate-950 flex items-center justify-center p-3 sm:p-4 shrink-0">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-h-[45vh] md:max-h-[70vh] w-auto object-contain rounded-xl"
                />
              </div>

              {/* Content Sidebar */}
              <div className="md:w-2/5 p-5 sm:p-8 flex flex-col justify-between bg-white overflow-y-auto">
                <div>
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-900 block mb-1">
                    {selectedImage.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                    {selectedImage.title}
                  </h3>
                  <p className="text-slate-600 text-xs font-normal leading-relaxed mb-6">
                    {lang === 'en'
                      ? 'Crafted with precision at JoJo\'s Makeover Studio & Salon in H & M Tower, SK Mujib Road, Agrabad, Chattogram.'
                      : 'জোজো\'স মেকওভার স্টুডিও এন্ড সেলুন, এইচ অ্যান্ড এম টাওয়ার (৪র্থ তলা), আগ্রাবাদ, চট্টগ্রাম।'}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <MagneticButton strength={0.25} className="w-full">
                    <button
                      onClick={() => { setSelectedImage(null); openBooking(); }}
                      className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg block"
                    >
                      <Sparkles className="w-4 h-4 fill-white shrink-0 inline" />
                      <span>{lang === 'en' ? 'Book Similar Transformation' : 'এই ধরনের লুকের বুকিং দিন'}</span>
                    </button>
                  </MagneticButton>

                  <a
                    href={`https://wa.me/8801645331535?text=Hello%20JoJo's%20Makeovers,%20I%20am%20interested%20in%20the%20look:%20${encodeURIComponent(selectedImage.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 shadow-md block text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 inline" />
                    <span>{lang === 'en' ? 'Inquire on WhatsApp' : 'হোয়াটসঅ্যাপে ইনকোয়ারি'}</span>
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
