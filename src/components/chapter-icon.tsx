import type { FC, SVGProps } from "react";

import type { ChapterId } from "@/content";
import BildungMobile from "@/icons/bildung-mobile.svg?react";
import Bildung from "@/icons/bildung.svg?react";
import KulturMobile from "@/icons/kultur-mobile.svg?react";
import Kultur from "@/icons/kultur.svg?react";
import NeueTechnologienMobile from "@/icons/neue-technologien-mobile.svg?react";
import NeueTechnologien from "@/icons/neue-technologien.svg?react";
import PrototypingMobile from "@/icons/prototyping-mobile.svg?react";
import Prototyping from "@/icons/prototyping.svg?react";
import SmartCityMobile from "@/icons/smart-city-mobile.svg?react";
import SmartCity from "@/icons/smart-city.svg?react";
import WeiteresMobile from "@/icons/weiteres-mobile.svg?react";
import Weiteres from "@/icons/weiteres.svg?react";

type Icon = FC<SVGProps<SVGSVGElement>>;

const icons: Record<ChapterId, { desktop: Icon; mobile: Icon }> = {
  smartCity: { desktop: SmartCity, mobile: SmartCityMobile },
  neueTechnologien: {
    desktop: NeueTechnologien,
    mobile: NeueTechnologienMobile,
  },
  bildung: { desktop: Bildung, mobile: BildungMobile },
  kultur: { desktop: Kultur, mobile: KulturMobile },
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
      <Mobile className='inline align-baseline md:hidden' />
      <Desktop className='hidden align-baseline md:inline' />
    </div>
  );
}
