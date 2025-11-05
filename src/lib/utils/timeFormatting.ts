// src/lib/utils/timeFormatting.ts
export const formatTime = (date: Date, use24Hour: boolean = false): string => {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: !use24Hour,
  });
};

export const addMinutes = (date: Date, minutes: number): Date => {
  const result = new Date(date);
  result.setMinutes(result.getMinutes() + minutes);
  return result;
};

export const formatDateRange = (start: Date, end: Date, use24Hour: boolean = false): string => {
  const startTime = formatTime(start, use24Hour);
  const endTime = formatTime(end, use24Hour);
  return `${startTime} - ${endTime}`;
};