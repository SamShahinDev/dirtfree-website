// components/ui/card/service-card.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from './card';
import { Button } from '../button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  price?: string;
  href?: string;
  features?: string[];
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  image,
  price,
  href,
  features = [],
  className,
}) => {
  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (href) {
      return (
        <Link href={href} className="block">
          {children}
        </Link>
      );
    }
    return <>{children}</>;
  };

  return (
    <CardWrapper>
      <Card 
        variant="service" 
        className={cn(
          'h-full group cursor-pointer',
          'hover:border-primary-light hover:shadow-md',
          'transition-all duration-300',
          className
        )}
      >
        {image && (
          <div className="relative w-full h-48 mb-4 -mx-6 -mt-6 overflow-hidden rounded-t-xl">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {price && (
              <div className="absolute top-4 right-4 bg-primary-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
                {price}
              </div>
            )}
          </div>
        )}
        
        <CardHeader>
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="flex-shrink-0 w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center text-primary-blue">
                {icon}
              </div>
            )}
            <div className="flex-1">
              <CardTitle className="group-hover:text-primary-blue transition-colors duration-200">
                {title}
              </CardTitle>
              {price && !image && (
                <div className="text-lg font-semibold text-primary-blue mt-1">
                  {price}
                </div>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <CardDescription className="mb-4">
            {description}
          </CardDescription>
          
          {features.length > 0 && (
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-gray">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>

        {href && (
          <CardFooter>
            <Button 
              variant="outline" 
              className="w-full group-hover:bg-primary-blue group-hover:text-white group-hover:border-primary-blue transition-all duration-200"
            >
              Learn More
            </Button>
          </CardFooter>
        )}
      </Card>
    </CardWrapper>
  );
};