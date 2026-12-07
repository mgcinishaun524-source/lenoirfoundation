// The LeNoir Foundation mark (hand print, "Hope in Motion").
// Served from the charity's Wix media library for now; move into /public before the Wix site closes.
const LOGO_SRC =
  'https://static.wixstatic.com/media/a7af79_27d8eaa95c3b4be08d49e56dc7cc3bec~mv2.png/v1/fill/w_240,h_229,al_c,q_90,enc_auto/lenoir-logo.png';

export default function LeNoirLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <img
        src={LOGO_SRC}
        alt=""
        className="h-11 w-auto sm:h-12 rounded-md shadow-sm"
        width={240}
        height={229}
        decoding="async"
      />
      <span className="font-display text-lg sm:text-xl leading-none text-brown">LeNoir Foundation</span>
    </div>
  );
}
