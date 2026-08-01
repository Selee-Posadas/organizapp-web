interface TimeBlockOptions {
  startHour?: number;
  endHour?: number;
  stepHours?: number;
}

export const generateTimeBlocks = ({
    startHour = 7,
    endHour = 23,
    stepHours = 1
}: TimeBlockOptions = {}) : string[] => {
    const blocks: string[] = [];

    for(let hour = startHour; hour <= endHour; hour += stepHours){
        const normalizedHour = hour % 24;
        const formattedHour = String(normalizedHour).padStart(2, '0');
        blocks.push(`${formattedHour}:00`);
    }

    return blocks;
};


interface FlexibleTimeBlockOptions {
  startHour?: number;
  endHour?: number;
  intervalMinutes?: number; // Ej: 30 o 60
}

export const generateFlexibleTimeSlots = ({
  startHour = 8,
  endHour = 22,
  intervalMinutes = 60,
}: FlexibleTimeBlockOptions = {}): string[] => {
  const slots: string[] = [];
  let currentMinutes = startHour * 60;
  const maxMinutes = endHour * 60;

  while (currentMinutes <= maxMinutes) {
    const hours = Math.floor(currentMinutes / 60) % 24;
    const mins = currentMinutes % 60;

    const formattedHH = String(hours).padStart(2, "0");
    const formattedMM = String(mins).padStart(2, "0");

    slots.push(`${formattedHH}:${formattedMM}`);
    currentMinutes += intervalMinutes;
  }

  return slots;
};

export const timeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + (minutes || 0);
};

export const isClassStartingInSlot = (
  classStartTime: string,
  slotStartTime: string,
  stepHours: number = 1
): boolean => {
  const classMinutes = timeToMinutes(classStartTime);
  const slotStartMinutes = timeToMinutes(slotStartTime);
  const slotEndMinutes = slotStartMinutes + stepHours * 60;


  return classMinutes >= slotStartMinutes && classMinutes < slotEndMinutes;
};

export const isClassContinuingInSlot = (
  classStartTime: string,
  classEndTime: string,
  slotStartTime: string
): boolean => {
  const classStartMins = timeToMinutes(classStartTime);
  const classEndMins = timeToMinutes(classEndTime);
  const slotStartMins = timeToMinutes(slotStartTime);

  return classStartMins < slotStartMins && classEndMins > slotStartMins;
};


export const calculateSlotSpan = (
  _classStartTime: string,
  classEndTime: string,
  slotStartTime: string,
  stepHours: number = 1
): number => {
  const slotStartMins = timeToMinutes(slotStartTime);
  const classEndMins = timeToMinutes(classEndTime);
  const slotDurationMins = stepHours * 60;

  const durationFromSlot = classEndMins - slotStartMins;
  return Math.ceil(durationFromSlot / slotDurationMins);
};

export const timeToDecimalHours = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours + (minutes || 0) / 60;
};

interface PositionStyle {
  top: string;
  height: string;
  left: string;
  width: string;
}

export const calculateCardPosition = (
  startTime: string,
  endTime: string,
  dayOfWeek: number,
  startHour: number = 8,
  hourHeightPx: number = 80,
  headerHeightPx: number = 48
): PositionStyle => {
  const startDecimal = timeToDecimalHours(startTime);
  const endDecimal = timeToDecimalHours(endTime);
  const duration = Math.max(endDecimal - startDecimal, 0.5); 


  const topPx = headerHeightPx + (startDecimal - startHour) * hourHeightPx;
  const heightPx = duration * hourHeightPx;


  const totalDays = 6;
  const dayIndex = dayOfWeek - 1;
  const leftPercent = (dayIndex / totalDays) * 100;
  const widthPercent = 100 / totalDays;

  return {
    top: `${topPx}px`,
    height: `${heightPx}px`,
    left: `${leftPercent}%`,
    width: `${widthPercent}%`,
  };
};