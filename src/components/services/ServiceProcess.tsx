// src/components/services/ServiceProcess.tsx
import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { Card } from '../ui/Card';

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration?: string;
  details?: string[];
}

export interface ServiceProcessProps {
  steps: ProcessStep[];
  variant?: 'horizontal' | 'vertical';
  className?: string;
  showAnimation?: boolean;
}

export interface ProcessStepProps {
  step: ProcessStep;
  index: number;
  isLast: boolean;
  variant: 'horizontal' | 'vertical';
  showAnimation?: boolean;
  animationDelay?: number;
}

const ProcessStep: React.FC<ProcessStepProps> = ({
  step,
  index,
  isLast,
  variant,
  showAnimation = true,
  animationDelay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView && showAnimation) {
      controls.start('visible');
    } else if (!showAnimation) {
      controls.set('visible');
    }
  }, [isInView, controls, showAnimation]);

  const stepVariants = {
    hidden: {
      opacity: 0,
      y: variant === 'vertical' ? 50 : 0,
      x: variant === 'horizontal' ? 50 : 0,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: animationDelay,
        ease: 'easeOut',
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 15,
        delay: animationDelay + 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { 
      pathLength: 0,
      opacity: 0,
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: animationDelay + 0.4,
        ease: 'easeInOut',
      },
    },
  };

  const stepNumber = index + 1;

  return (
    <motion.div
      ref={ref}
      className={`process-step process-step--${variant}`}
      initial="hidden"
      animate={controls}
      variants={stepVariants}
    >
      {/* Step Content */}
      <div className="process-step__content">
        {/* Step Badge */}
        <motion.div 
          className="process-step__badge"
          variants={iconVariants}
        >
          <div className="process-step__number">
            {stepNumber}
          </div>
          <div className="process-step__icon">
            <Icon name={step.icon} size={24} />
          </div>
        </motion.div>

        {/* Step Details */}
        <Card className="process-step__details" variant="elevated">
          <div className="process-step__header">
            <h3 className="process-step__title">{step.title}</h3>
            {step.duration && (
              <span className="process-step__duration">{step.duration}</span>
            )}
          </div>
          
          <p className="process-step__description">{step.description}</p>
          
          {step.details && step.details.length > 0 && (
            <ul className="process-step__list">
              {step.details.map((detail, detailIndex) => (
                <motion.li
                  key={detailIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={controls}
                  transition={{ 
                    delay: animationDelay + 0.6 + (detailIndex * 0.1),
                    duration: 0.4 
                  }}
                >
                  {detail}
                </motion.li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Connector Line */}
      {!isLast && (
        <div className="process-step__connector">
          {variant === 'horizontal' ? (
            <svg 
              className="process-step__line" 
              viewBox="0 0 100 4"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 0 2 L 100 2"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
                variants={lineVariants}
                initial="hidden"
                animate={controls}
              />
            </svg>
          ) : (
            <svg 
              className="process-step__line" 
              viewBox="0 0 4 100"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 2 0 L 2 100"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeDasharray="5,5"
                variants={lineVariants}
                initial="hidden"
                animate={controls}
              />
            </svg>
          )}
        </div>
      )}
    </motion.div>
  );
};

export const ServiceProcess: React.FC<ServiceProcessProps> = ({
  steps,
  variant = 'horizontal',
  className = '',
  showAnimation = true,
}) => {
  const [currentVariant, setCurrentVariant] = useState(variant);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle responsive variant switching
  useEffect(() => {
    const handleResize = () => {
      if (variant === 'horizontal' && window.innerWidth < 768) {
        setCurrentVariant('vertical');
      } else if (variant === 'horizontal' && window.innerWidth >= 768) {
        setCurrentVariant('horizontal');
      }
    };

    handleResize(); // Set initial variant
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [variant]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      ref={containerRef}
      className={`service-process service-process--${currentVariant} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={containerVariants}
    >
      <div className="service-process__container">
        {steps.map((step, index) => (
          <ProcessStep
            key={step.id}
            step={step}
            index={index}
            isLast={index === steps.length - 1}
            variant={currentVariant}
            showAnimation={showAnimation}
            animationDelay={index * 0.2}
          />
        ))}
      </div>
    </motion.div>
  );
};

// Hook for creating process steps
export const useProcessSteps = (steps: Omit<ProcessStep, 'id'>[]) => {
  return steps.map((step, index) => ({
    ...step,
    id: `step-${index + 1}`,
  }));
};

export default ServiceProcess;