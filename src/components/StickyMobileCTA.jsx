import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const StickyMobileCTA = ({ onClick }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling 300px
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: isVisible ? 0 : 100, opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-30 md:hidden"
        >
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onClick}
                className="w-full py-4 bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark font-bold text-lg rounded-xl shadow-2xl shadow-barber-gold/30"
            >
                Agendar Cita
            </motion.button>
        </motion.div>
    );
};

export default StickyMobileCTA;
