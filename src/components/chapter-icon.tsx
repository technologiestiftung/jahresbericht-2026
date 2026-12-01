import type { FC, SVGProps } from "react";

import type { ChapterId } from "@/content";
import Bildung from "@/icons/bildung.svg?react";
import KiVerwaltung from "@/icons/ki-verwaltung.svg?react";
import Kultur from "@/icons/kultur.svg?react";
import NeueTechnologien from "@/icons/neue-technologien.svg?react";
import PublicData from "@/icons/public-data.svg?react";
import Resilienz from "@/icons/resilienz.svg?react";
import SmartCity from "@/icons/smart-city.svg?react";

// The 2026 icons use one SVG for both breakpoints.
const icons: Record<ChapterId, FC<SVGProps<SVGSVGElement>>> = {
  smartCity: SmartCity,
  kiVerwaltung: KiVerwaltung,
  publicData: PublicData,
  resilienz: Resilienz,
  neueTechnologien: NeueTechnologien,
  kultur: Kultur,
  bildung: Bildung,
};

type ChapterIconProps = {
  id: ChapterId;
};

export function ChapterIcon({ id }: ChapterIconProps) {
  const Icon = icons[id];
  return (
    // Inline SVG like 2025 (keeps the same baseline spacing)
    <div className='text-center md:text-left'>
      {/* 190px on mobile, 204px on desktop (sizes from 2025) */}
      <Icon className='inline size-47.5 align-baseline md:size-51' />
    </div>
  );
}
