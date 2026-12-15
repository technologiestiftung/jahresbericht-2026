import { RichText } from "@/components/rich-text";
import { buttonVariants } from "@/components/ui/button";
import content from "@/content";
import PointerIcon from "@/icons/pointer.svg?react";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  label?: string;
  className?: string;
};

export function LinkButton({
  href,
  label = content.labels.defaultButton,
  className,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer'
      className={cn(buttonVariants({ variant: "tsb", size: "tsb" }), className)}
    >
      <PointerIcon
        aria-hidden
        className='size-4 min-w-4 group-hover/button:*:fill-white'
      />
      <RichText
        as='span'
        html={label}
        className='translate-y-px font-clan text-body font-bold'
      />
    </a>
  );
}
