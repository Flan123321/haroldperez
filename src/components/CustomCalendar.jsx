import { motion } from 'framer-motion';
import { useState } from 'react';

const CustomCalendar = ({ onDateSelect, selectedDate }) => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);

    // Generate calendar days
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];

        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add actual days
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    const days = getDaysInMonth(currentMonth);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    const timeSlots = [
        '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
    ];

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const handleDateClick = (date) => {
        if (date && date >= today) {
            onDateSelect({ date, time: selectedTime });
        }
    };

    const handleTimeClick = (time) => {
        setSelectedTime(time);
        if (selectedDate) {
            onDateSelect({ date: selectedDate, time });
        }
    };

    const isDateSelected = (date) => {
        if (!date || !selectedDate) return false;
        return date.toDateString() === selectedDate.toDateString();
    };

    const isDateDisabled = (date) => {
        if (!date) return true;
        return date < today;
    };

    return (
        <div className="space-y-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={handlePrevMonth}
                    className="p-2 hover:bg-barber-light-gray rounded-lg transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <h3 className="text-xl font-semibold">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>

                <button
                    onClick={handleNextMonth}
                    className="p-2 hover:bg-barber-light-gray rounded-lg transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-2 mb-2">
                {dayNames.map((day) => (
                    <div key={day} className="text-center text-sm text-gray-500 font-medium">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
                {days.map((date, index) => {
                    const disabled = isDateDisabled(date);
                    const selected = isDateSelected(date);

                    return (
                        <motion.button
                            key={index}
                            whileHover={!disabled ? { scale: 1.1 } : {}}
                            whileTap={!disabled ? { scale: 0.95 } : {}}
                            onClick={() => handleDateClick(date)}
                            disabled={disabled}
                            className={`
                aspect-square rounded-lg text-sm font-medium transition-all
                ${!date ? 'invisible' : ''}
                ${disabled ? 'text-gray-600 cursor-not-allowed' : 'hover:bg-barber-light-gray cursor-pointer'}
                ${selected ? 'bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark' : 'text-white'}
              `}
                        >
                            {date ? date.getDate() : ''}
                        </motion.button>
                    );
                })}
            </div>

            {/* Time Slots */}
            {selectedDate && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-6 border-t border-white/10"
                >
                    <h4 className="text-lg font-semibold mb-4">Selecciona una hora</h4>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {timeSlots.map((time) => (
                            <motion.button
                                key={time}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleTimeClick(time)}
                                className={`
                  py-2 px-3 rounded-lg text-sm font-medium transition-all
                  ${selectedTime === time
                                        ? 'bg-gradient-to-r from-barber-gold to-barber-copper text-barber-dark'
                                        : 'bg-barber-light-gray hover:bg-barber-gray text-white'
                                    }
                `}
                            >
                                {time}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default CustomCalendar;
