// src/types/booking.ts
export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  technician?: {
    id: string;
    name: string;
    avatar?: string;
  };
  price?: number;
  duration?: number;
}

export interface BookingService {
  id: string;
  name: string;
  duration: number; // minutes
  price: number;
  description?: string;
}