const src = `${import.meta.env.BASE_URL}dasd.png`;

export function LogoMark({ className = 'h-9 w-auto' }: { className?: string }) {
  return <img src={src} alt="" aria-hidden="true" className={className} width={141} height={141} />;
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className ?? ''}`}>
      <LogoMark />
      <span className="text-[1.05rem] leading-tight font-bold tracking-tight text-white">DASD DECA Prep</span>
    </span>
  );
}

export function Credit({ className }: { className?: string }) {
  return (
    <p className={className}>
      by Advik Kashyap
      <br />
      Made for Downingtown Area School District DECA
    </p>
  );
}
