import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  variant = "horizontal",
  size = "md",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "mark") {
    const dim = size === "sm" ? 30 : size === "lg" ? 48 : 38;
    return (
      <Image
        src="/images/logo-mark.png"
        alt="Smile Craft Dental Clinic mark"
        width={dim}
        height={dim}
        priority={priority}
        className={cn("object-contain shrink-0", className)}
      />
    );
  }

  if (variant === "stacked") {
    const width = size === "sm" ? 132 : size === "lg" ? 210 : 172;
    const height = Math.round((width * 251) / 451);
    return (
      <Image
        src="/images/logo.png"
        alt="Smile Craft Dental Clinic"
        width={width}
        height={height}
        priority={priority}
        className={cn("object-contain shrink-0", className)}
      />
    );
  }

  // Horizontal lockup: icon mark beside wordmark (keeps sticky header balanced)
  const markSize = size === "sm" ? 32 : size === "lg" ? 46 : 40;
  const wordWidth = size === "sm" ? 124 : size === "lg" ? 176 : 152;
  const wordHeight = Math.round((wordWidth * 94) / 443);

  return (
    <span className={cn("inline-flex items-center gap-2.5 shrink-0", className)}>
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={markSize}
        height={markSize}
        priority={priority}
        className="object-contain shrink-0"
      />
      <Image
        src="/images/logo-wordmark.png"
        alt="Smile Craft Dental Clinic"
        width={wordWidth}
        height={wordHeight}
        priority={priority}
        className="object-contain shrink-0"
      />
    </span>
  );
}
