type BrandLogoProps = {
  className?: string;
  decorative?: boolean;
  priority?: boolean;
  sizes?: string;
};

export default function BrandLogo({ className = "", decorative = false }: BrandLogoProps) {
  return (
    <span
      className={`brand-logo ${className}`}
      aria-hidden={decorative || undefined}
    >
      kishan
    </span>
  );
}
