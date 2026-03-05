import { Link } from "react-router-dom";
import brandLogo from "@/assets/brand-logo.png";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  imgClassName?: string;
  textClassName?: string;
  withText?: boolean;
  isLink?: boolean;
}

export function BrandLogo({
  className,
  imgClassName,
  textClassName,
  withText = true,
  isLink = true,
}: BrandLogoProps) {
  const content = (
    <>
      <img
        src={brandLogo}
        alt="Booky Logo"
        className={cn("h-[28px] w-auto object-contain", imgClassName)}
      />
      {withText && (
        <span
          className={cn(
            "text-xl font-bold text-gray-900 leading-none font-sans",
            textClassName,
          )}
        >
          Booky
        </span>
      )}
    </>
  );

  const containerClass = cn("flex items-center gap-2 shrink-0", className);

  if (isLink) {
    return (
      <Link to="/" className={containerClass}>
        {content}
      </Link>
    );
  }

  return <div className={containerClass}>{content}</div>;
}
