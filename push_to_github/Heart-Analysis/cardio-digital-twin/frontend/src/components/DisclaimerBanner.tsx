import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-[#13294B] text-white rounded-lg p-4 text-xs shadow-sm">
      <div className="flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#D9B14C] shrink-0 mt-0.5" />
        <div className="space-y-1">


        </div>
      </div>
    </div>
  );
};

