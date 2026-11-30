import type { FC, SVGProps } from "react";

import type { ChapterId } from "@/content";
import Bildung from "@/icons/bildung.svg?react";
import Kultur from "@/icons/kultur.svg?react";
import NeueTechnologien from "@/icons/neue-technologien.svg?react";
import PrototypingMobile from "@/icons/prototyping-mobile.svg?react";
import Prototyping from "@/icons/prototyping.svg?react";
import SmartCity from "@/icons/smart-city.svg?react";
import WeiteresMobile from "@/icons/weiteres-mobile.svg?react";
import Weiteres from "@/icons/weiteres.svg?react";

type Icon = FC<SVGProps<SVGSVGElement>>;

// The 2026 icons use one SVG for both breakpoints; the 2025 ones have a separate mobile crop.
const icons: Record<ChapterId, { desktop: Icon; mobile: Icon }> = {
  smartCity: { desktop: SmartCity, mobile: SmartCity },
  neueTechnologien: { desktop: NeueTechnologien, mobile: NeueTechnologien },
  bildung: { desktop: Bildung, mobile: Bildung },
  kultur: { desktop: Kultur, mobile: Kultur },
  prototyping: { desktop: Prototyping, mobile: PrototypingMobile },
  weitereAktivitaeten: { desktop: Weiteres, mobile: WeiteresMobile },
};

type ChapterIconProps = {
  id: ChapterId;
};

export function ChapterIcon({ id }: ChapterIconProps) {
  const { desktop: Desktop, mobile: Mobile } = icons[id];
  return (
    // Inline SVGs like 2025 (keeps the same baseline spacing)
    <div className='text-center md:text-left'>
      {/* 190px on mobile, 204px on desktop (sizes from 2025) */}
      <Mobile className='inline size-47.5 align-baseline md:hidden' />
      <Desktop className='hidden size-51 align-baseline md:inline' />
    </div>
  );
}
