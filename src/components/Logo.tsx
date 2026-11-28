const logo = "/nchg-logo.png";
import logoWhite from "@/assets/nchg-logo-white.webp";

interface LogoProps {
  className?: string;
  alt?: string;
  variant?: "default" | "white";
}

const Logo = ({ className = "h-10 w-auto", alt = "NCHG Limited - Sustainable Titanium Solutions", variant = "default" }: LogoProps) => {
  const logoSrc = variant === "white" ? logoWhite : logo;
  
  return (
    <img
      src={logoSrc}
      alt={alt}
      className={className}
      loading="eager"
      decoding="async"
    />
  );
};

export default Logo;