import { motion } from 'framer-motion';
import { useState } from 'react';

// SVG Icon Components
const ScissorsIcon = () => (
    <img src="icons/scissor.svg" alt="Scissors" className="w-full h-full" />
);

const BeardIcon = () => (
    <img src="icons/beard.svg" alt="Beard" className="w-full h-full" />
);

const RazorIcon = () => (
    <img src="icons/razor.svg" alt="Razor" className="w-full h-full" />
);

const services = [
    {
        id: 'corte',
        title: 'Corte Premium',
        description: 'Corte personalizado con técnicas clásicas y modernas. Incluye lavado, corte, peinado y acabado con productos premium.',
        price: '$12.000',
        duration: '45 min',
        icon: ScissorsIcon,
    },
    {
        id: 'barba',
        title: 'Arreglo de Barba',
        description: 'Perfilado y cuidado profesional de barba. Incluye recorte, afeitado de contornos y tratamiento hidratante.',
        price: '$12.000',
        duration: '30 min',
        icon: BeardIcon,
    },
    {
        id: 'pack',
        title: 'Pack Premium',
        description: 'La experiencia definitiva: corte + barba + tratamiento facial. El servicio más completo para el caballero moderno.',
        price: '$17.000',
        duration: '75 min',
        icon: RazorIcon,
        featured: true,
    },
];

const ServicesGrid = ({ onServiceSelect }) => {
    const [hoveredId, setHoveredId] = useState(null);

    return (
        <section className="relative py-20 px-6 bg-barber-dark overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <motion.div
                    animate={{
                        backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: 'reverse',
                    }}
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(201, 169, 97, 0.3) 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                    }}
                ></motion.div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-24 h-1 bg-gradient-to-r from-barber-gold to-barber-copper mx-auto mb-6"
                    ></motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Nuestros <span className="text-gradient-gold">Servicios</span>
                    </h2>
                    <p className="text-gray-400 text-lg">Elige la experiencia perfecta para ti</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            onHoverStart={() => setHoveredId(service.id)}
                            onHoverEnd={() => setHoveredId(null)}
                            whileHover={{ y: -10, scale: 1.02 }}
                            onClick={() => onServiceSelect(service)}
                            className={`relative cursor-pointer group ${service.featured ? 'md:scale-105' : ''}`}
                        >
                            {service.featured && (
                                <motion.div
                                    animate={{
                                        scale: [1, 1.05, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-barber-gold to-barber-copper px-4 py-1 rounded-full text-barber-dark text-sm font-semibold z-10 shadow-lg shadow-barber-gold/50"
                                >
                                    ⭐ Más Popular
                                </motion.div>
                            )}

                            {/* Glow Effect on Hover */}
                            {hoveredId === service.id && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute -inset-1 bg-gradient-to-r from-barber-gold to-barber-copper rounded-2xl blur-lg opacity-30"
                                ></motion.div>
                            )}

                            <div
                                className={`relative glass-effect rounded-2xl p-8 h-full transition-all duration-300 ${hoveredId === service.id
                                    ? 'border-2 border-barber-gold shadow-2xl shadow-barber-gold/20'
                                    : 'border-2 border-transparent'
                                    }`}
                            >
                                {/* Animated Icon */}
                                <motion.div
                                    animate={hoveredId === service.id ? {
                                        rotate: [0, -10, 10, -10, 0],
                                        scale: [1, 1.1, 1],
                                    } : {}}
                                    transition={{ duration: 0.5 }}
                                    className="w-16 h-16 mb-6"
                                >
                                    <service.icon />
                                </motion.div>

                                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-gradient-gold transition-all">
                                    {service.title}
                                </h3>

                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {service.description}
                                </p>

                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <div className="text-3xl font-bold text-gradient-gold">
                                            {service.price}
                                        </div>
                                        <div className="text-sm text-gray-500">⏱️ {service.duration}</div>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark font-semibold rounded-lg hover:shadow-lg hover:shadow-barber-gold/30 transition-all duration-300 relative overflow-hidden group"
                                >
                                    <span className="relative z-10">Seleccionar</span>
                                    <motion.div
                                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
                                    ></motion.div>
                                </motion.button>

                                {/* Corner Decorations */}
                                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-barber-gold/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-barber-gold/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Decorative Divider */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex items-center justify-center gap-4 mt-16"
                >
                    <div className="h-px w-32 bg-gradient-to-r from-transparent via-barber-gold to-transparent"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesGrid;
