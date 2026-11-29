import React from 'react';

export const PaymentMethodLogo: React.FC<{ methodKey: string; className?: string }> = ({
  methodKey,
  className = 'h-12 w-full',
}) => {
  switch (methodKey) {
    case 'vodafone_cash':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#E60000" />
            <path
              d="M23.5 9C17 9 12.5 13.8 12.5 20.5C12.5 26.2 16.5 30.2 21.6 30.2C26.2 30.2 29.2 27.1 29.2 23.1C29.2 19.3 26.4 16.8 22.8 16.8C20.5 16.8 19 17.8 18.4 18.8C18.5 14.5 21 11.4 25.1 10.6L23.5 9Z"
              fill="#FFFFFF"
            />
          </svg>
          <div className="text-right leading-tight">
            <div className="text-xs font-extrabold text-[#E60000]">vodafone</div>
            <div className="text-[11px] font-bold text-[#1b3a53]">CASH</div>
          </div>
        </div>
      );

    case 'instapay':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="10" fill="#5F259F" />
            <path d="M12 20L21 11V17H28L19 29V23H12V20Z" fill="#00D4AA" />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black tracking-tight text-[#5F259F]">InstaPay</div>
            <div className="text-[10px] font-bold text-[#00A884]">انستاباي</div>
          </div>
        </div>
      );

    case 'orange_cash':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="3" y="3" width="34" height="34" rx="4" fill="#FF7900" />
            <rect x="9" y="26" width="22" height="5" fill="#FFFFFF" />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black text-[#FF7900]">Orange</div>
            <div className="text-[11px] font-bold text-[#1b3a53]">Cash</div>
          </div>
        </div>
      );

    case 'etisalat_cash':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="18" fill="#6DB33F" />
            <path
              d="M13 21C13 15.8 16.5 12 21 12C24.8 12 27.5 14.4 27.5 17.8C27.5 21 24.7 22.8 20.8 22.8H16.8C17.2 25.4 19 26.8 21.8 26.8C23.8 26.8 25.4 26 26.5 25L28 28.1C26.4 29.4 24.2 30.2 21.4 30.2C16.2 30.2 13 26.7 13 21Z"
              fill="#FFFFFF"
            />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black text-[#4B8B26]">e&amp; money</div>
            <div className="text-[10px] font-bold text-[#1b3a53]">اتصالات كاش</div>
          </div>
        </div>
      );

    case 'binance':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="10" fill="#181A20" />
            <path
              d="M20 9L24.2 13.2L17.1 20.3L12.9 16.1L20 9ZM26.9 15.9L31.1 20.1L26.9 24.3L22.7 20.1L26.9 15.9ZM13.1 15.9L17.3 20.1L13.1 24.3L8.9 20.1L13.1 15.9ZM20 22.8L24.2 27L20 31.2L15.8 27L20 22.8ZM20 17.1L22.9 20L20 22.9L17.1 20L20 17.1Z"
              fill="#F3BA2F"
            />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black text-[#181A20]">BINANCE</div>
            <div className="text-[10px] font-bold text-[#B7830A]">بينانس</div>
          </div>
        </div>
      );

    case 'we_pay':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="10" fill="#7B2CBF" />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="16"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              WE
            </text>
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black text-[#7B2CBF]">WE Pay</div>
            <div className="text-[10px] font-bold text-[#1b3a53]">وي باي</div>
          </div>
        </div>
      );

    case 'telda':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="36" height="36" rx="10" fill="#0F172A" />
            <path d="M11 13H29V18H22.5V29H17.5V18H11V13Z" fill="#34D399" />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black tracking-wide text-[#0F172A]">Telda</div>
            <div className="text-[10px] font-bold text-[#059669]">تيلدا</div>
          </div>
        </div>
      );

    case 'meeza':
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="6" width="36" height="28" rx="6" fill="#005BAA" />
            <path d="M8 26L15 14L20 22L25 14L32 26" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="text-left leading-tight">
            <div className="text-sm font-black text-[#005BAA]">Meeza</div>
            <div className="text-[10px] font-bold text-[#1b3a53]">ميزة</div>
          </div>
        </div>
      );

    default:
      return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect x="2" y="4" width="36" height="32" rx="8" fill="#1B3A53" />
            <path d="M20 9L31 15H9L20 9Z" fill="#FFFFFF" />
            <rect x="11" y="17" width="3.5" height="10" fill="#FFFFFF" />
            <rect x="18.25" y="17" width="3.5" height="10" fill="#FFFFFF" />
            <rect x="25.5" y="17" width="3.5" height="10" fill="#FFFFFF" />
            <rect x="9" y="28.5" width="22" height="3" fill="#43E55B" />
          </svg>
          <div className="text-right leading-tight">
            <div className="text-xs font-extrabold text-[#1b3a53]">تحويل بنكي</div>
            <div className="text-[10px] font-semibold text-[#5b7285]">Bank Transfer</div>
          </div>
        </div>
      );
  }
};
