import Link from "next/link";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-body font-semibold uppercase tracking-eyebrow transition-colors duration-400 ease-signature outline-none focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        filled: "bg-brand text-bg-dark hover:bg-brand-hover",
        outline:
          "border border-line-medium text-text-dark hover:border-brand hover:bg-brand/10",
        ghost: "text-text-dark hover:bg-bg-accent",
        dark: "bg-bg-dark text-text-light hover:bg-bg-dark/85",
      },
      size: {
        sm: "h-9 px-4 text-brow-sm",
        base: "h-btn px-6 text-brow",
        lg: "h-12 px-8 text-brow",
      },
    },
    defaultVariants: {
      variant: "filled",
      size: "base",
    },
  }
);

export default function Button({
  className,
  variant,
  size,
  href,
  children,
  ...props
}) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export { buttonVariants };