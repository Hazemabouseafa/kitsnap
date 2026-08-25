'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
  iconOnly?: boolean;
  href?: string;
  className?: string;
}

export function Logo({
  size = 'md',
  showBadge = true,
  iconOnly = false,
  href = '/',
  className = '',
}: LogoProps) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const badgeSize = size === 'sm' ? 'text-[9px] px-1 py-0.5' : 'text-[10px] px-1.5 py-0.5';

  const content = (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`.trim()}>
      <div className={`${iconSize} rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-all duration-200 relative overflow-hidden`}>
        <div className="absolute inset-0.5 rounded-lg border border-white/20"></div>
        <svg className="w-5 h-5 text-white fill-white transform group-hover:rotate-6 transition-transform" viewBox="0 0 24 24">
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex items-center gap-1.5">
          <span className={`${textSize} font-extrabold tracking-tight text-slate-900`}>
            Kit<span className="text-indigo-600">Snap</span>
          </span>
          {showBadge && (
            <span className={`${badgeSize} font-extrabold uppercase tracking-wider bg-indigo-50 text-indigo-700 rounded-md border border-indigo-200/80`}>
              Pro
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}