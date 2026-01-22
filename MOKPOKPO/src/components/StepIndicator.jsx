import React from 'react';
import { Check } from 'lucide-react';

const StepIndicator = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
        <div key={s} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${currentStep >= s ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
            {currentStep > s ? <Check className="w-6 h-6" /> : s}
          </div>
          {s < totalSteps && <div className={`w-12 h-1 mx-2 ${currentStep > s ? 'bg-indigo-600' : 'bg-gray-200'}`} />}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;