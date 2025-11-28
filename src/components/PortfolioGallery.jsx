import { motion } from 'framer-motion';
import { useState } from 'react';

const portfolioImages = [
    { id: 1, src: '/images/02e314ac-a9d0-4022-a87a-6ae86db9f6a0.webp' },
    { id: 2, src: '/images/3e110ca0-e6b4-454d-8a6c-2c5df764babe.webp' },
    { id: 3, src: '/images/8195ce0c-1bf5-4fd9-b5c2-d7fbbbf591d0.webp' },
    { id: 4, src: '/images/8d0bf40e-4b50-47a0-95fb-c4a4e18d84b9.webp' },
    { id: 5, src: '/images/addd97ce-74af-4861-996a-10d20b9a0483.webp' },
    { id: 6, src: '/images/b6ca68b0-400e-4acc-8d30-afa7c44dfd29.webp' },
    { id: 7, src: '/images/c3352647-1017-4435-932e-9d5ca6c78546.webp' },
    { id: 8, src: '/images/c76cfabb-5de7-406c-9d96-ca373951ae45.webp' },
    { id: 9, src: '/images/d8718ae4-7149-480e-b715-4ccb2832980d.webp' },
    { id: 10, src: '/images/e7e529d6-eb9f-4675-b6ad-ec6b2fbc1576.webp' },
];

const PortfolioGallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="relative py-20 px-6 bg-barber-gray overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-24 h-1 bg-gradient-to-r from-barber-gold to-barber-copper mx-auto mb-6"
                    ></motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Nuestro <span className="text-gradient-gold">Trabajo</span>
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Galería de cortes y estilos realizados por Harold
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {portfolioImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            onClick={() => setSelectedImage(image)}
                            className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
                        >
                            {/* Barber Pole Border Effect */}
                            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
                                <div className="absolute inset-0 rounded-xl border-4 border-transparent bg-gradient-to-br from-barber-gold via-barber-copper to-barber-gold bg-clip-border animate-pulse"></div>
                            </div>

                            <img
                                src={image.src}
                                alt="Corte de cabello profesional"
                                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                            />

                            {/* Light Gold Overlay with Scissors Icon */}
                            <div className="absolute inset-0 bg-barber-gold opacity-0 group-hover:opacity-30 transition-all duration-500">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        initial={{ scale: 0, rotate: -180 }}
                                        whileHover={{ scale: 1, rotate: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="bg-barber-dark p-6 rounded-full shadow-2xl"
                                    >
                                        <svg className="w-12 h-12 text-barber-gold" fill="currentColor" viewBox="0 0 512 512">
                                            <path d="M256 192l-39.5-39.5c4.9-12.6 7.5-26.2 7.5-40.5C224 50.1 173.9 0 112 0S0 50.1 0 112s50.1 112 112 112c14.3 0 27.9-2.7 40.5-7.5L192 256l-39.5 39.5c-12.6-4.9-26.2-7.5-40.5-7.5C50.1 288 0 338.1 0 400s50.1 112 112 112 112-50.1 112-112c0-14.3-2.7-27.9-7.5-40.5L499.2 76.8c7.1-7.1 7.1-18.5 0-25.6-28.3-28.3-74.1-28.3-102.4 0L256 192zm-48 208c0 26.5-21.5 48-48 48s-48-21.5-48-48 21.5-48 48-48 48 21.5 48 48zm-48-240c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48z" />
                                        </svg>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Corner Accent */}
                            <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-barber-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-barber-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </motion.div>
                    ))}
                </div>

                {/* Decorative Elements */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex items-center justify-center gap-4 mt-12"
                >
                    <div className="h-px w-20 bg-gradient-to-r from-transparent to-barber-gold"></div>
                    <svg className="w-6 h-6 text-barber-gold" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                    <div className="h-px w-20 bg-gradient-to-l from-transparent to-barber-gold"></div>
                </motion.div>
            </div>

            {/* Enhanced Lightbox Modal */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 p-3 bg-barber-dark/80 hover:bg-barber-gold rounded-lg transition-all z-10 group"
                    >
                        <svg className="w-8 h-8 text-white group-hover:text-barber-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <motion.div
                        initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="max-w-5xl max-h-[90vh] relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Elegant Decorative Frame */}
                        <div className="absolute -inset-6 bg-gradient-to-br from-barber-gold via-barber-copper to-barber-gold opacity-30 rounded-2xl blur-2xl"></div>

                        {/* Corner Decorations */}
                        <div className="absolute -top-4 -left-4 w-16 h-16 border-t-4 border-l-4 border-barber-gold rounded-tl-lg"></div>
                        <div className="absolute -top-4 -right-4 w-16 h-16 border-t-4 border-r-4 border-barber-gold rounded-tr-lg"></div>
                        <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-barber-gold rounded-bl-lg"></div>
                        <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-barber-gold rounded-br-lg"></div>

                        <div className="relative bg-barber-dark p-2 rounded-lg shadow-2xl">
                            <img
                                src={selectedImage.src}
                                alt="Corte de cabello profesional"
                                className="relative w-full h-full object-contain rounded-lg max-h-[80vh]"
                            />
                        </div>

                        <div className="absolute -bottom-16 left-0 right-0 text-center">
                            <p className="text-barber-gold text-lg font-semibold">Harold Perez Barbershop</p>
                            <p className="text-gray-400 text-sm">Por Harold Perez</p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </section>
    );
};

export default PortfolioGallery;
