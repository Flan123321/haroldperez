import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import CustomCalendar from './CustomCalendar';

const BookingModal = ({ isOpen, onClose, selectedService }) => {
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        service: selectedService,
        date: null,
        time: null,
        name: '',
        email: '',
        phone: '',
    });

    const handleDateSelect = ({ date, time }) => {
        setBookingData({ ...bookingData, date, time });
    };

    const handleInputChange = (e) => {
        setBookingData({ ...bookingData, [e.target.name]: e.target.value });
    };

    const handleNextStep = () => {
        setStep(step + 1);
    };

    const handlePrevStep = () => {
        setStep(step - 1);
    };

    const handleSubmit = () => {
        // Here would be the payment integration
        console.log('Booking submitted:', bookingData);
        alert('¡Reserva confirmada! Recibirás un email de confirmación.');
        onClose();
        setStep(1);
    };

    const canProceedStep2 = bookingData.date && bookingData.time;
    const canProceedStep3 = bookingData.name && bookingData.email && bookingData.phone;

    const depositAmount = selectedService ?
        (parseFloat(selectedService.price.replace('$', '').replace('.', '')) * 0.5).toLocaleString('es-CL') : '0';

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="glass-effect rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="sticky top-0 glass-effect border-b border-white/10 p-6 flex items-center justify-between rounded-t-2xl">
                                <div>
                                    <h2 className="text-2xl font-bold">Reservar Cita</h2>
                                    <p className="text-sm text-gray-400 mt-1">
                                        Paso {step} de 3
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Progress Bar */}
                            <div className="px-6 pt-4">
                                <div className="flex gap-2">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className={`h-1 flex-1 rounded-full transition-all ${i <= step ? 'bg-gradient-to-r from-barber-gold to-barber-copper' : 'bg-barber-light-gray'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <AnimatePresence mode="wait">
                                    {/* Step 1: Service Confirmation */}
                                    {step === 1 && (
                                        <motion.div
                                            key="step1"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <div>
                                                <h3 className="text-xl font-semibold mb-4">Servicio Seleccionado</h3>
                                                <div className="glass-effect rounded-xl p-6 border border-barber-gold/30">
                                                    <div className="flex items-start justify-between">
                                                        <div>
                                                            <div className="text-4xl mb-3">{selectedService?.icon}</div>
                                                            <h4 className="text-2xl font-bold mb-2">{selectedService?.title}</h4>
                                                            <p className="text-gray-400 mb-4">{selectedService?.description}</p>
                                                            <div className="flex items-center gap-4">
                                                                <span className="text-2xl font-bold text-gradient-gold">
                                                                    {selectedService?.price}
                                                                </span>
                                                                <span className="text-gray-500">{selectedService?.duration}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Step 2: Date & Time Selection */}
                                    {step === 2 && (
                                        <motion.div
                                            key="step2"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <div>
                                                <h3 className="text-xl font-semibold mb-4">Selecciona Fecha y Hora</h3>
                                                <CustomCalendar
                                                    onDateSelect={handleDateSelect}
                                                    selectedDate={bookingData.date}
                                                />
                                            </div>

                                            {bookingData.date && bookingData.time && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="glass-effect rounded-xl p-4 border border-barber-gold/30"
                                                >
                                                    <p className="text-sm text-gray-400 mb-1">Tu cita:</p>
                                                    <p className="text-lg font-semibold">
                                                        {bookingData.date.toLocaleDateString('es-CL', {
                                                            weekday: 'long',
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })} a las {bookingData.time}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    )}

                                    {/* Step 3: Contact Info & Payment */}
                                    {step === 3 && (
                                        <motion.div
                                            key="step3"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <div>
                                                <h3 className="text-xl font-semibold mb-4">Información de Contacto</h3>
                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium mb-2">Nombre Completo</label>
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            value={bookingData.name}
                                                            onChange={handleInputChange}
                                                            className="w-full px-4 py-3 bg-barber-light-gray border border-white/10 rounded-lg focus:border-barber-gold focus:outline-none transition-colors"
                                                            placeholder="Juan Pérez"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-2">Email</label>
                                                        <input
                                                            type="email"
                                                            name="email"
                                                            value={bookingData.email}
                                                            onChange={handleInputChange}
                                                            className="w-full px-4 py-3 bg-barber-light-gray border border-white/10 rounded-lg focus:border-barber-gold focus:outline-none transition-colors"
                                                            placeholder="juan@ejemplo.com"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium mb-2">Teléfono</label>
                                                        <input
                                                            type="tel"
                                                            name="phone"
                                                            value={bookingData.phone}
                                                            onChange={handleInputChange}
                                                            className="w-full px-4 py-3 bg-barber-light-gray border border-white/10 rounded-lg focus:border-barber-gold focus:outline-none transition-colors"
                                                            placeholder="+56 9 1234 5678"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Payment Section */}
                                            <div className="glass-effect rounded-xl p-6 border-2 border-barber-gold/50">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <svg className="w-6 h-6 text-barber-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                                    </svg>
                                                    <h4 className="text-lg font-semibold">Abonar 50% para Asegurar tu Hora</h4>
                                                </div>

                                                <div className="mb-4">
                                                    <div className="flex items-baseline gap-2 mb-2">
                                                        <span className="text-3xl font-bold text-gradient-gold">${depositAmount}</span>
                                                        <span className="text-gray-400">CLP</span>
                                                    </div>
                                                    <p className="text-sm text-gray-400">
                                                        El 50% restante se paga al finalizar el servicio
                                                    </p>
                                                </div>

                                                {/* Payment Method Placeholder */}
                                                <div className="space-y-3">
                                                    <p className="text-sm font-medium text-gray-300">Método de Pago:</p>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <button className="glass-effect p-4 rounded-lg border border-white/10 hover:border-barber-gold transition-colors">
                                                            <div className="text-sm font-medium">MercadoPago</div>
                                                        </button>
                                                        <button className="glass-effect p-4 rounded-lg border border-white/10 hover:border-barber-gold transition-colors">
                                                            <div className="text-sm font-medium">Webpay</div>
                                                        </button>
                                                    </div>
                                                    <p className="text-xs text-gray-500 mt-2">
                                                        * Integración de pago próximamente disponible
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Footer Actions */}
                            <div className="sticky bottom-0 glass-effect border-t border-white/10 p-6 flex gap-3 rounded-b-2xl">
                                {step > 1 && (
                                    <button
                                        onClick={handlePrevStep}
                                        className="px-6 py-3 bg-barber-light-gray hover:bg-barber-gray rounded-lg font-medium transition-colors"
                                    >
                                        Atrás
                                    </button>
                                )}

                                {step < 3 ? (
                                    <button
                                        onClick={handleNextStep}
                                        disabled={step === 2 && !canProceedStep2}
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark font-semibold rounded-lg hover:shadow-lg hover:shadow-barber-gold/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Continuar
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        disabled={!canProceedStep3}
                                        className="flex-1 px-6 py-3 bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark font-semibold rounded-lg hover:shadow-lg hover:shadow-barber-gold/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Confirmar Reserva
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;
