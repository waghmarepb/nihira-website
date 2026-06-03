import Image from "next/image";
import Link from "next/link";

/** Source asset: 300×121 px (transparent PNG) */
const LOGO_WIDTH = 300;
const LOGO_HEIGHT = 121;

type LogoProps = {
  className?: string;
  priority?: boolean;
  onNavigate?: () => void;
  variant?: "header" | "footer";
};

export function Logo({
  className = "",
  priority,
  onNavigate,
  variant = "header",
}: LogoProps) {
  const height = variant === "footer" ? 52 : 44;
  const width = Math.round((LOGO_WIDTH / LOGO_HEIGHT) * height);

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      onClick={onNavigate}
    >
      <Image
        src="/logo.png"
        alt="Nihira Food Engineering"
        width={width}
        height={height}
        className="block object-contain object-left"
        priority={priority}
        unoptimized
      />
    </Link>
  );
}
