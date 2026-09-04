import Image from "next/image";

interface M2LogoProps {
  className?: string;
  width?: number;
  priority?: boolean;
}

export default function M2Logo({
  className = "",
  width = 140,
  priority = false,
}: M2LogoProps) {
  const aspectHeight = Math.round((width * 596) / 842);

  return (
    <Image
      src="/M2 Creative logo MD-02.webp"
      alt="M2 Creative & Consulting"
      width={width}
      height={aspectHeight}
      style={{ width: `${width}px`, height: "auto" }}
      className={`logo-gold ${className}`}
      priority={priority}
    />
  );
}
