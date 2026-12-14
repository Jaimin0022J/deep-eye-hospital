import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Logo({
  className = 'h-12',
  variant = 'horizontal', // "horizontal" | "vertical" | "icon"
  darkMode = false,
  showSubtitle = true,
}) {
  const { language, t } = useLanguage();
  const isIndic = language === 'gu' || language === 'hi';
  const brandFill = darkMode ? '#60a5fa' : '#021F91';

  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 ${
        variant === 'vertical' ? 'flex-col text-center' : 'flex-row'
      }`}
    >
      {/* Vectorized EyeCare logo matching the uploaded emblem & wordmark */}
      <div className="relative flex-shrink-0">
        <svg
          viewBox="0 0 724 675"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="EyeCare Logo"
        >
          {/* Top Crescent Arch */}
          <path
            d="M 123 177 A 256.5 256.5 0 0 1 600 177 A 298.5 298.5 0 0 0 123 177 Z"
            fill={brandFill}
          />

          {/* Central Eye Pupil */}
          <circle cx="361.5" cy="209" r="123" fill={brandFill} />
          {/* Specular Highlights */}
          <circle cx="286" cy="165" r="22" fill="#ffffff" />
          <circle cx="322" cy="185" r="11.5" fill="#ffffff" />

          {/* Left Caring Hand */}
          <path
            d="M 113 218 C 113 199, 122 194, 134 194 C 144 194, 150 198, 153 202 C 156 199, 162 198, 168 198 C 180 198, 188 205, 188 218 L 188 282 C 188 292, 204 289, 224 300 C 256 320, 296 364, 353 390 L 353 464 A 248.5 248.5 0 0 1 113 218 Z"
            fill={brandFill}
          />

          {/* Right Caring Hand */}
          <path
            d="M 610 218 C 610 199, 601 194, 589 194 C 579 194, 573 198, 570 202 C 567 199, 561 198, 555 198 C 543 198, 535 205, 535 218 L 535 282 C 535 292, 519 289, 499 300 C 467 320, 427 364, 370 390 L 370 464 A 248.5 248.5 0 0 0 610 218 Z"
            fill={brandFill}
          />

          {/* EyeCare Wordmark */}
          <text
            x="361.5"
            y="624"
            textAnchor="middle"
            fill={brandFill}
            fontFamily="Georgia, 'Times New Roman', Times, serif"
            fontSize="172"
            fontWeight="700"
            letterSpacing="-1"
          >
            EyeCare
          </text>
        </svg>
      </div>

      {/* Typography */}
      {variant !== 'icon' && (
        <div className="flex flex-col text-left min-w-0 max-w-[165px] sm:max-w-[260px] md:max-w-none">
          {showSubtitle && (
            <span
              className={`${
                isIndic
                  ? 'text-[9.5px] sm:text-xs font-bold leading-snug'
                  : 'text-[9px] sm:text-xs font-bold tracking-wide leading-snug'
              } ${darkMode ? 'text-hospital-300' : 'text-hospital-600'}`}
            >
              {t.logo.managedBy}
            </span>
          )}
          <span
            className={`font-extrabold leading-snug ${
              darkMode ? 'text-white' : 'text-[#021F91]'
            } text-[11.5px] sm:text-base lg:text-[17px] ${isIndic ? 'mt-0.5' : ''}`}
          >
            {t.logo.hospitalLine}
          </span>
        </div>
      )}
    </div>
  );
}
