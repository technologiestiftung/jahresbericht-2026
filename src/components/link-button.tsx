import { RichText } from "@/components/rich-text";
import { Button } from "@/components/ui/button";
import content from "@/content";
import PointerIcon from "@/icons/pointer.svg?react";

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
    <Button
      variant='tsb'
      size='tsb'
      nativeButton={false}
      // Content (icon + label) is passed as children of Button, see below.
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      render={<a href={href} target='_blank' rel='noreferrer' />}
      className={className}
      role="link"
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
    </Button>
  );
}
