// src/components/booking/TimeSlotSelector.tsx
'use client';

import React, { useMemo } from 'react';
import { Clock, User, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatTime, addMinutes } from '@/lib/utils/timeFormatting';
import { TimeSlot } from '@/types/booking';
import { cn } from '@/lib/utils';

interface TimeSlotSelectorProps {
  date: Date;
  availableSlots: TimeSlot[];
  selectedSlot?: TimeSlot;
  serviceEstimate?: number; // minutes
  onSlotSelect: (slot: TimeSlot) => void;
  loading?: boolean;
  displayOptions?: SlotDisplayOptions;
}

interface SlotDisplayOptions {
  showDuration: boolean;
  showTechnician: boolean;
  groupByPeriod: boolean;
  highlight24Hour?: boolean;
}

interface GroupedSlots {
  morning: TimeSlot[];
  afternoon: TimeSlot[];
  evening: TimeSlot[];
}

interface SlotConflict {
  hasConflict: boolean;
  conflictReason?: string;
}

const defaultDisplayOptions: SlotDisplayOptions = {
  showDuration: true,
  showTechnician: false,
  groupByPeriod: true,
  highlight24Hour: false,
};

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({
  date,
  availableSlots,
  selectedSlot,
  serviceEstimate = 60,
  onSlotSelect,
  loading = false,
  displayOptions = defaultDisplayOptions,
}) => {
  // Group slots by time periods
  const groupedSlots = useMemo((): GroupedSlots => {
    const groups: GroupedSlots = {
      morning: [],
      afternoon: [],
      evening: [],
    };

    availableSlots.forEach((slot) => {
      const hour = new Date(slot.startTime).getHours();
      
      if (hour < 12) {
        groups.morning.push(slot);
      } else if (hour < 17) {
        groups.afternoon.push(slot);
      } else {
        groups.evening.push(slot);
      }
    });

    // Sort each group by time
    Object.keys(groups).forEach((period) => {
      groups[period as keyof GroupedSlots].sort((a, b) => 
        new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
      );
    });

    return groups;
  }, [availableSlots]);

  // Check for conflicts with selected slot and service duration
  const checkSlotConflict = (slot: TimeSlot): SlotConflict => {
    if (!slot.available) {
      return {
        hasConflict: true,
        conflictReason: 'Time slot is not available'
      };
    }

    const slotStart = new Date(slot.startTime);
    const slotEnd = new Date(slot.endTime);
    const serviceEnd = addMinutes(slotStart, serviceEstimate);

    // Check if service would extend beyond slot end time
    if (serviceEnd > slotEnd) {
      return {
        hasConflict: true,
        conflictReason: 'Service duration exceeds available time'
      };
    }

    // Check for conflicts with other booked slots
    const hasOverlap = availableSlots.some((otherSlot) => {
      if (otherSlot.id === slot.id || otherSlot.available) return false;
      
      const otherStart = new Date(otherSlot.startTime);
      const otherEnd = new Date(otherSlot.endTime);
      
      return (serviceEnd > otherStart && slotStart < otherEnd);
    });

    if (hasOverlap) {
      return {
        hasConflict: true,
        conflictReason: 'Conflicts with existing booking'
      };
    }

    return { hasConflict: false };
  };

  // Calculate estimated completion time
  const getCompletionTime = (slot: TimeSlot): string => {
    const startTime = new Date(slot.startTime);
    const endTime = addMinutes(startTime, serviceEstimate);
    return formatTime(endTime, displayOptions.highlight24Hour);
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="space-y-6">
        {['Morning', 'Afternoon', 'Evening'].map((period) => (
          <div key={period} className="space-y-3">
            <div className="h-5 w-20 bg-gray-200 animate-pulse rounded" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-16 bg-gray-200 animate-pulse rounded-lg"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Render individual time slot
  const renderTimeSlot = (slot: TimeSlot) => {
    const conflict = checkSlotConflict(slot);
    const isSelected = selectedSlot?.id === slot.id;
    const completionTime = getCompletionTime(slot);

    return (
      <Button
        key={slot.id}
        variant={isSelected ? "default" : conflict.hasConflict ? "secondary" : "outline"}
        className={cn(
          "relative h-auto min-h-[44px] p-3 flex flex-col items-start text-left transition-all duration-200",
          "hover:shadow-md focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
          {
            "bg-blue-600 text-white shadow-md": isSelected,
            "opacity-50 cursor-not-allowed": conflict.hasConflict,
            "hover:bg-blue-50 hover:border-blue-300": !conflict.hasConflict && !isSelected,
            "border-red-200 bg-red-50": conflict.hasConflict && !isSelected,
          }
        )}
        disabled={conflict.hasConflict}
        onClick={() => !conflict.hasConflict && onSlotSelect(slot)}
        title={conflict.conflictReason}
      >
        <div className="flex items-center gap-2 w-full">
          <Clock className="h-4 w-4 flex-shrink-0" />
          <span className="font-medium">
            {formatTime(new Date(slot.startTime), displayOptions.highlight24Hour)}
          </span>
        </div>

        {displayOptions.showDuration && (
          <div className="text-sm opacity-75 mt-1">
            Ends ~{completionTime}
          </div>
        )}

        {displayOptions.showTechnician && slot.technician && (
          <div className="flex items-center gap-1 text-xs opacity-75 mt-1">
            <User className="h-3 w-3" />
            <span>{slot.technician.name}</span>
          </div>
        )}

        {conflict.hasConflict && (
          <div className="absolute top-1 right-1">
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </div>
        )}

        {isSelected && (
          <div className="absolute inset-0 border-2 border-blue-400 rounded-lg pointer-events-none" />
        )}
      </Button>
    );
  };

  // Render time period group
  const renderTimePeriod = (title: string, slots: TimeSlot[]) => {
    if (slots.length === 0) return null;

    const periodIcons = {
      Morning: '🌅',
      Afternoon: '☀️',
      Evening: '🌙'
    };

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{periodIcons[title as keyof typeof periodIcons]}</span>
          <h3 className="text-lg font-semibold text-gray-900">
            {title}
          </h3>
          <span className="text-sm text-gray-500">
            ({slots.filter(slot => !checkSlotConflict(slot).hasConflict).length} available)
          </span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {slots.map(renderTimeSlot)}
        </div>
      </div>
    );
  };

  // No slots available
  if (availableSlots.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Available Time Slots
        </h3>
        <p className="text-gray-500">
          Please select a different date or check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with date and service info */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Available Time Slots
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Service Duration: {serviceEstimate} minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{date.toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Time slot groups */}
      {displayOptions.groupByPeriod ? (
        <div className="space-y-8">
          {renderTimePeriod('Morning', groupedSlots.morning)}
          {renderTimePeriod('Afternoon', groupedSlots.afternoon)}
          {renderTimePeriod('Evening', groupedSlots.evening)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {availableSlots
            .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
            .map(renderTimeSlot)}
        </div>
      )}

      {/* Selected slot summary */}
      {selectedSlot && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
            <h3 className="font-medium text-green-900">Selected Time Slot</h3>
          </div>
          <div className="text-sm text-green-700 space-y-1">
            <p>
              <strong>Start:</strong> {formatTime(new Date(selectedSlot.startTime), displayOptions.highlight24Hour)}
            </p>
            <p>
              <strong>Estimated Completion:</strong> {getCompletionTime(selectedSlot)}
            </p>
            {selectedSlot.technician && displayOptions.showTechnician && (
              <p>
                <strong>Technician:</strong> {selectedSlot.technician.name}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeSlotSelector;