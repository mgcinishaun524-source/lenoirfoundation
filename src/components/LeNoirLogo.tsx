// The LeNoir Foundation mark (hand print, "Hope in Motion").
const LOGO_SRC = '/lenoir-logo.webp';

export default function LeNoirLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <img
        src={LOGO_SRC}
        alt=""
        className="h-11 w-auto sm:h-12 rounded-md ring-1 ring-brown/10"
        width={150}
        height={150}
        decoding="async"
      />
      <span className="font-display text-lg sm:text-xl leading-none text-brown">LeNoir Foundation</span>
    </div>
  );
}
