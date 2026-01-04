import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { isDateInPast, isDateBlocked } from '../lib/utils';

interface CalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  blockedDates: string[];
  minDate?: Date;
}

export function Calendar({ selectedDate, onSelectDate, blockedDates, minDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const startDayOfWeek = monthStart.getDay();
  const emptyDays = Array.from({ length: startDayOfWeek }, (_, i) => i);

  const isDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (isDateInPast(date)) return true;
    if (isDateBlocked(date, blockedDates)) return true;
    return false;
  };

  const isSelected = (date: Date) => {
    if (!selectedDate) return false;
    return format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-stone-200">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="font-semibold text-stone-900 capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: es })}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs font-medium text-stone-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {emptyDays.map(i => (
          <div key={`empty-${i}`} />
        ))}
        {days.map(day => {
          const disabled = isDisabled(day);
          const selected = isSelected(day);
          const today = isToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => !disabled && onSelectDate(day)}
              disabled={disabled}
              className={`
                aspect-square p-2 rounded-lg text-sm transition-all
                ${disabled ? 'text-stone-300 cursor-not-allowed' : 'hover:bg-amber-50 cursor-pointer'}
                ${selected ? 'bg-amber-700 text-white font-semibold hover:bg-amber-800' : ''}
                ${today && !selected ? 'border border-amber-700 font-semibold' : ''}
                ${!selected && !disabled && !today ? 'text-stone-700' : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-xs text-stone-500 space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-700 rounded"></div>
          <span>Fecha seleccionada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border border-amber-700 rounded"></div>
          <span>Hoy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-stone-200 rounded"></div>
          <span>No disponible</span>
        </div>
      </div>
    </div>
  );
}
