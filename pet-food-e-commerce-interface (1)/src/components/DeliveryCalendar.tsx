import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar, Truck, AlertTriangle } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { motion, AnimatePresence } from 'framer-motion';

interface DeliveryCalendarProps {
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
}

const timeSlots = [
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '13:00 - 14:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '18:00 - 19:00',
  '19:00 - 20:00',
  '20:00 - 21:00',
];

export default function DeliveryCalendar({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: DeliveryCalendarProps) {
  const { lang } = useI18n();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const now = new Date();
  const currentHour = now.getHours();

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Today at midnight for date comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthNamesTR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const monthNamesEN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthNames = lang === 'tr' ? monthNamesTR : monthNamesEN;

  const dayNamesTR = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const dayNamesEN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayNames = lang === 'tr' ? dayNamesTR : dayNamesEN;

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Check if a date is in the past (before today)
  const isDateDisabled = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  // Check if a date is today
  const isToday = (day: number) => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date.getTime() === today.getTime();
  };

  const isDateSelected = (day: number) => {
    if (!selectedDate) return false;
    const date = new Date(year, month, day);
    const sel = new Date(selectedDate);
    return date.toDateString() === sel.toDateString();
  };

  const handleDateClick = (day: number) => {
    if (isDateDisabled(day)) return;
    const date = new Date(year, month, day);
    onSelectDate(date.toISOString().split('T')[0]);
    // Reset time when date changes
    onSelectTime('');
  };

  // Check if a time slot is in the past for TODAY
  const isTimeDisabled = (slot: string) => {
    if (!selectedDate) return false;
    const selected = new Date(selectedDate);
    selected.setHours(0, 0, 0, 0);

    // If selected date is after today, all times are available
    if (selected.getTime() > today.getTime()) return false;

    // If selected date is today, check if time has passed
    if (selected.getTime() === today.getTime()) {
      const startHour = parseInt(slot.split(':')[0]);
      return startHour <= currentHour;
    }

    return false;
  };

  const formatSelectedDate = () => {
    if (!selectedDate) return '';
    const d = new Date(selectedDate);
    return d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long' });
  };

  return (
    <div className="space-y-5">
      {/* Calendar */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              {lang === 'tr' ? 'Teslimat Tarihi' : 'Delivery Date'}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            <span className="text-sm font-bold text-slate-900 dark:text-white min-w-[110px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {dayNames.map((d) => (
            <div key={d} className="text-center text-[11px] font-bold text-slate-400 dark:text-slate-500 py-2 uppercase tracking-wider">
              {d}
            </div>
          ))}
          {days.map((day, i) => (
            <div key={i} className="aspect-square p-0.5">
              {day && (
                <button
                  onClick={() => handleDateClick(day)}
                  disabled={isDateDisabled(day)}
                  className={`w-full h-full rounded-xl text-sm font-bold transition-all duration-200 relative ${
                    isDateSelected(day)
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
                      : isDateDisabled(day)
                      ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                      : isToday(day)
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border-2 border-primary-200 dark:border-primary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105'
                  }`}
                >
                  {day}
                  {isToday(day) && !isDateSelected(day) && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full" />
                  )}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Past dates warning */}
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
          <AlertTriangle className="w-3 h-3" />
          <span>{lang === 'tr' ? 'Geçmiş tarihler seçilemez' : 'Past dates cannot be selected'}</span>
        </div>
      </div>

      {/* Time Slots */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-4 sm:p-6 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                {lang === 'tr' ? 'Teslimat Saati' : 'Delivery Time'}
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto font-medium">
                {formatSelectedDate()}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {timeSlots.map((slot) => {
                const disabled = isTimeDisabled(slot);
                return (
                  <button
                    key={slot}
                    onClick={() => !disabled && onSelectTime(slot)}
                    disabled={disabled}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 relative ${
                      selectedTime === slot
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 scale-105'
                        : disabled
                        ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed line-through opacity-60'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                    }`}
                  >
                    {slot}
                    {disabled && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-[8px] text-white font-bold">!</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isToday(parseInt(selectedDate.split('-')[2]) || 0) && (
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-500 dark:text-amber-400">
                <AlertTriangle className="w-3 h-3" />
                <span>
                  {lang === 'tr'
                    ? 'Bugün için geçmiş saatler seçilemez'
                    : 'Past time slots cannot be selected for today'}
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary */}
      {selectedDate && selectedTime && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-5 text-white shadow-lg shadow-primary-500/20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/70">
                {lang === 'tr' ? 'Seçilen Teslimat' : 'Selected Delivery'}
              </p>
              <p className="font-bold text-sm">
                {new Date(selectedDate).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}{' '}
                - {selectedTime}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
