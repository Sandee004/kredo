import React from 'react';

interface KredoLogoProps {
  className?: string;
  showText?: boolean;
}

export const KredoLogo: React.FC<KredoLogoProps> = ({
  className = 'h-8 w-8',
  showText = false,
}) => {
  return (
    <div className="flex items-center gap-2.5">
      <div className={`relative flex items-center justify-center rounded-xl overflow-hidden shrink-0 ${className}`}>
        <img
          src="/kredo-emblem.png"
          alt="Kredo Emblem"
          className="h-full w-full object-contain drop-shadow-xs"
        />
      </div>

      {showText && (
        <div>
          <span className="text-base font-bold tracking-tight text-slate-900 leading-none">
            Kredo
          </span>
          <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">
            Financial Reconciler
          </p>
        </div>
      )}
    </div>
  );
};
