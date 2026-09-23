import content from "@/content";
import ArrowIcon from "@/icons/arrow.svg?react";
import { cn } from "@/lib/utils";

type SliderArrowProps = {
  direction: "previous" | "next";
  onClick: () => void;
  className?: string;
};

export function SliderArrow({
  direction,
  onClick,
  className,
}: SliderArrowProps) {
  return (
    <button
      type='button'
      aria-label={
        direction === "previous"
          ? content.labels.sliderPrevious
          : content.labels.sliderNext
      }
      onClick={onClick}
      className={cn(
        "w-22.5 cursor-pointer",
        direction === "previous" && "-scale-x-100",
        className,
      )}
    >
      <ArrowIcon aria-hidden className='size-full' />
    </button>
  );
}
