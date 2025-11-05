'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Faq {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: Faq[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="bg-white rounded-xl shadow-lg border-2 border-amber-200 overflow-hidden">
          <button
            onClick={() => setOpenFaq(openFaq === index ? null : index)}
            className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-amber-50 transition-colors"
          >
            <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
            {openFaq === index ? (
              <ChevronUp className="w-6 h-6 text-orange-600 flex-shrink-0" />
            ) : (
              <ChevronDown className="w-6 h-6 text-orange-600 flex-shrink-0" />
            )}
          </button>
          {openFaq === index && (
            <div className="px-6 pb-5 text-gray-700 border-t border-amber-100 pt-4">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
