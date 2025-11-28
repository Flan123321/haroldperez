import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const reviews = [
    { name: 'Claudio', time: 'Anteayer', text: ':)', rating: 5 },
    { name: 'Felipe Ignacio López Orellana', time: 'Hace 3 días', text: 'Se pasa bien hablando con Harold cuando te cortas el pelo y es el mejor peluquero de Temuco', rating: 5 },
    { name: 'Claudio', time: 'Hace 2 semanas', text: 'Excelente 👍', rating: 5 },
    { name: 'Agustin lillo', time: 'El mes pasado', text: 'un parcero 10/10 le da todo el cut', rating: 5 },
    { name: 'Felipe Ignacio López Orellana', time: 'El mes pasado', text: 'Muy buena atención', rating: 5 },
    { name: 'Sebastian', time: 'Hace 3 meses', text: 'Muy buena atención', rating: 5 },
    { name: 'Nicolás Carrasco', time: 'Hace 3 meses', text: 'Buena atención, muy profesional y atento con lo que se pide.', rating: 5 },
    { name: 'Cristobal Farfan', time: 'Hace 3 meses', text: 'Exelente servicio siempre amigo.', rating: 5 },
    { name: 'Baltazar gonzalez', time: 'Hace 3 meses', text: 'Muy buen corte', rating: 5 },
    { name: 'Felipe Ignacio López Orellana', time: 'Hace 4 meses', text: 'Muy buena experiencia cortándome el pelo con Harold y también lo paso muy bien hablando con él', rating: 5 },
    { name: 'George Martinez', time: 'Hace 4 meses', text: 'Excelente trabajo, totalmente recomendable', rating: 5 },
    { name: 'EDUARDO', time: 'Hace 4 meses', text: 'Excelente atención! Muy afable y profesional! Recomendado al 100%.', rating: 5 },
    { name: 'walala', time: 'Hace 5 meses', text: 'simplemente el mejor de todo temuco.', rating: 5 },
    { name: 'Luciano', time: 'Hace 5 meses', text: 'el mejor de temuco', rating: 5 },
    { name: 'Matías', time: 'Hace 5 meses', text: 'Sin duda el mejor barbero de Temuco.', rating: 5 },
    { name: 'BENJAMIN BAEZA', time: 'Hace 5 meses', text: 'Muy buen servicio', rating: 5 },
    { name: 'Sebastian Henriquez', time: 'Hace 5 meses', text: 'El mejor barber de temuco, casi 3 años cortandome con el parce y es seco', rating: 5 },
    { name: 'Lukas Leiva', time: 'Hace 6 meses', text: '100/10 el corte', rating: 5 },
    { name: 'Tomas', time: 'Hace 6 meses', text: 'Buen ambiente y buena atención, y como siempre la calidad excelente del corte de Harold, recomendado al 100%', rating: 5 },
    { name: 'Katia Bando (Matteo)', time: 'Hace 6 meses', text: 'Excelente servicio y feliz con poder reservar las horas…', rating: 5 },
    { name: 'diego', time: 'Hace 6 meses', text: 'muy bueno el corte , 10/10 un crack harold🙌🏻🙌🏻', rating: 5 },
    { name: 'Gonzalo Marquez', time: 'Hace 6 meses', text: 'Excelente servicio, buena atención, muy recomendable.', rating: 5 },
    { name: 'Santiago Caamaño', time: 'Hace 6 meses', text: 'El corte es muy bueno además la pasas bien con harold y te dan bebida', rating: 5 },
    { name: 'Maikel', time: 'Hace 6 meses', text: 'El mejor de Temuco 😎', rating: 5 },
    { name: 'Simon', time: 'Hace 6 meses', text: 'Muy buen servicio 10/10 el mejor sin duda 100% recomendado 🔥🔥🔥', rating: 5 },
    { name: 'Patricio fuentes', time: 'Hace 6 meses', text: '10/10 lo mejor de temuco, venga donde harold si quiere quedar freshh para las noches en temucooo🔥', rating: 5 },
    { name: 'Juan', time: 'Hace 6 meses', text: '10/10 el mejor barber de tco muy amable te saca conversa simplemente 10/10 yo ya llevo casi dos años cortándome con el y ningún problema 🙌', rating: 5 },
    { name: 'Joaquin Valdebenito', time: 'Hace 6 meses', text: 'El mejor de chill-e', rating: 5 },
    { name: 'Lukas Méndez', time: 'Hace 6 meses', text: 'Muy buena atención acompañada de una grata conversación durante todo el servicio. Harold es muy profesional en lo que hace.', rating: 5 },
    { name: 'Cristofer', time: 'Hace 6 meses', text: 'Excelente servicio!!. Dale y sigue mejorando el estilo', rating: 5 },
];

// Floating stars component for background effect
const FloatingStars = () => {
    const stars = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full bg-barber-gold/30"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
};

const ReviewsCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [progress, setProgress] = useState(0);
    const timerRef = useRef(null);
    const progressRef = useRef(null);

    const AUTO_PLAY_INTERVAL = 6000; // 6 seconds

    // Auto-play logic with pause functionality
    useEffect(() => {
        if (isPaused) return;

        // Progress animation
        progressRef.current = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) return 0;
                return prev + (100 / (AUTO_PLAY_INTERVAL / 50));
            });
        }, 50);

        // Auto advance
        timerRef.current = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % reviews.length);
            setProgress(0);
        }, AUTO_PLAY_INTERVAL);

        return () => {
            clearInterval(timerRef.current);
            clearInterval(progressRef.current);
        };
    }, [isPaused, currentIndex]);

    // Pause on user interaction
    const handleUserInteraction = (callback) => {
        return () => {
            setIsPaused(true);
            setProgress(0);
            callback();

            // Resume after 10 seconds of inactivity
            setTimeout(() => {
                setIsPaused(false);
            }, 10000);
        };
    };

    const handlePrev = handleUserInteraction(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    });

    const handleNext = handleUserInteraction(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    });

    const handleDotClick = (index) => {
        handleUserInteraction(() => {
            setDirection(index > currentIndex ? 1 : -1);
            setCurrentIndex(index);
        })();
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex]);

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.8,
            rotateY: direction > 0 ? 45 : -45,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            rotateY: 0,
        },
        exit: (direction) => ({
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.8,
            rotateY: direction < 0 ? 45 : -45,
        }),
    };

    const starVariants = {
        initial: { scale: 0, rotate: -180 },
        animate: (i) => ({
            scale: 1,
            rotate: 0,
            transition: {
                delay: i * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 10,
            },
        }),
    };

    return (
        <section className="py-20 px-6 bg-barber-dark relative overflow-hidden">
            {/* Floating Stars Background */}
            <FloatingStars />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Lo Que Dicen Nuestros <span className="text-gradient-gold">Clientes</span>
                    </h2>
                    <p className="text-gray-400 text-lg">30 reseñas de 5 estrellas</p>
                </motion.div>

                <div className="relative">
                    {/* Review Card with AnimatePresence */}
                    <div className="overflow-hidden relative">
                        <AnimatePresence initial={false} custom={direction} mode="wait">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: 'spring', stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.3 },
                                    scale: { duration: 0.3 },
                                    rotateY: { duration: 0.4 },
                                }}
                                className="glass-effect rounded-2xl p-8 md:p-12 min-h-[280px] flex flex-col justify-between relative overflow-hidden group"
                                whileHover={{ scale: 1.02 }}
                            >
                                {/* Gradient overlay on hover */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-br from-barber-gold/10 via-transparent to-barber-copper/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{ pointerEvents: 'none' }}
                                />

                                {/* Stars with stagger animation */}
                                <div className="flex gap-1 mb-6 relative z-10">
                                    {[...Array(5)].map((_, i) => (
                                        <motion.svg
                                            key={i}
                                            custom={i}
                                            variants={starVariants}
                                            initial="initial"
                                            animate="animate"
                                            className="w-6 h-6 text-barber-gold drop-shadow-[0_0_8px_rgba(201,169,97,0.5)]"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                            whileHover={{
                                                scale: 1.3,
                                                rotate: 360,
                                                filter: "drop-shadow(0 0 12px rgba(201,169,97,0.8))",
                                            }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </motion.svg>
                                    ))}
                                </div>

                                {/* Review Text */}
                                <motion.p
                                    className="text-xl md:text-2xl text-white mb-6 leading-relaxed relative z-10"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <span className="text-barber-gold text-5xl leading-none">"</span>
                                    {reviews[currentIndex].text}
                                    <span className="text-barber-gold text-5xl leading-none">"</span>
                                </motion.p>

                                {/* Author */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="relative z-10"
                                >
                                    <p className="font-semibold text-lg text-white">
                                        {reviews[currentIndex].name}
                                    </p>
                                    <p className="text-sm text-gray-400">{reviews[currentIndex].time}</p>
                                </motion.div>

                                {/* Progress Bar */}
                                {!isPaused && (
                                    <motion.div
                                        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-barber-gold to-barber-copper"
                                        initial={{ width: '0%' }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.05, ease: "linear" }}
                                    />
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <motion.button
                            onClick={handlePrev}
                            className="p-3 glass-effect rounded-full hover:bg-barber-gold/20 transition-all"
                            whileHover={{ scale: 1.1, backgroundColor: "rgba(201, 169, 97, 0.2)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </motion.button>

                        {/* Dots Indicator */}
                        <div className="flex gap-2">
                            {reviews.slice(0, Math.min(10, reviews.length)).map((_, i) => (
                                <motion.button
                                    key={i}
                                    onClick={() => handleDotClick(i)}
                                    className={`h-2 rounded-full transition-all ${i === currentIndex % Math.min(10, reviews.length)
                                            ? 'bg-barber-gold w-8'
                                            : 'bg-gray-600 hover:bg-gray-500 w-2'
                                        }`}
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    animate={{
                                        backgroundColor: i === currentIndex % Math.min(10, reviews.length)
                                            ? "#C9A961"
                                            : "#4B5563",
                                    }}
                                />
                            ))}
                        </div>

                        <motion.button
                            onClick={handleNext}
                            className="p-3 glass-effect rounded-full hover:bg-barber-gold/20 transition-all"
                            whileHover={{ scale: 1.1, backgroundColor: "rgba(201, 169, 97, 0.2)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </motion.button>
                    </div>

                    {/* Review Counter with pause indicator */}
                    <div className="text-center mt-6 flex items-center justify-center gap-3">
                        <p className="text-sm text-gray-500">
                            {currentIndex + 1} de {reviews.length}
                        </p>
                        {isPaused && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-xs text-barber-gold flex items-center gap-1"
                            >
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                Pausado
                            </motion.span>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReviewsCarousel;
