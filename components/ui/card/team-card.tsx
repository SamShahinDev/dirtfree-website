// components/ui/card/team-card.tsx
import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from './card';
import { Badge } from '../badge';
import { Award, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TeamMemberCardProps {
  name: string;
  position: string;
  bio: string;
  image: string;
  certifications?: string[];
  yearsWithCompany?: number;
  className?: string;
}

export const TeamCard: React.FC<TeamMemberCardProps> = ({
  name,
  position,
  bio,
  image,
  certifications = [],
  yearsWithCompany,
  className,
}) => {
  return (
    <Card 
      variant="team" 
      padding="sm"
      className={cn('h-full group', className)}
    >
      {/* Image */}
      <div className="relative w-full h-64 mb-4 overflow-hidden rounded-lg">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {yearsWithCompany && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-primary-blue flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{yearsWithCompany} years</span>
          </div>
        )}
      </div>

      <CardContent className="pt-0">
        {/* Name and Position */}
        <div className="text-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-charcoal mb-1">
            {name}
          </h3>
          <p className="text-primary-blue font-medium">
            {position}
          </p>
        </div>

        {/* Bio */}
        <p className="text-sm text-neutral-gray leading-relaxed mb-4">
          {bio}
        </p>

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Award className="w-4 h-4 text-primary-blue" />
              <span className="text-sm font-medium text-neutral-charcoal">
                Certifications
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {certifications.map((cert, index) => (
                <Badge 
                  key={index} 
                  variant="secondary"
                  className="text-xs"
                >
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};