/** Original 3D-style artwork (SVG) echoing the reference hero's composition: discs, plates and labelled callouts. */
export default function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[1.15/1] w-full max-w-[760px] select-none">
      <svg viewBox="0 0 760 660" className="floaty h-full w-full" role="img" aria-label="Abstract 3D composition of discs and plates">
        <defs>
          <linearGradient id="gBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fc3ee" /><stop offset="1" stopColor="#1f6fd0" /></linearGradient>
          <linearGradient id="gPurple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9a9ff" /><stop offset="1" stopColor="#5b2fd6" /></linearGradient>
          <linearGradient id="gPurpleEdge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a3de0" /><stop offset="1" stopColor="#38158f" /></linearGradient>
          <linearGradient id="gOrange" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9d63" /><stop offset=".55" stopColor="#f2541d" /><stop offset="1" stopColor="#d3220f" /></linearGradient>
          <linearGradient id="gOrangeEdge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff2d12" /><stop offset="1" stopColor="#a40d05" /></linearGradient>
          <radialGradient id="gGlass" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#e6f6ff" /><stop offset="1" stopColor="#a8d8f7" /></radialGradient>
          <filter id="blur"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <ellipse cx="380" cy="600" rx="230" ry="26" fill="#010120" opacity=".08" filter="url(#blur)" />
        {/* glass sphere with cut wedge */}
        <path d="M380 120a230 230 0 1 0 190 360l-70-28 12-60-95 34V120h-37z" fill="url(#gGlass)" opacity=".82" />
        <path d="M380 120a230 230 0 1 0 190 360" fill="none" stroke="#5b9fe0" strokeWidth="2.5" opacity=".6" />
        <path d="M470 330l108 150" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".75" />
        {/* blue vertical disc */}
        <path d="M60 330c60-60 160 10 230 120 40 62 36 130-10 150-60 26-130-70-190-150-40-52-48-92-30-120z" fill="url(#gBlue)" />
        <path d="M60 330c-10 22-6 50 14 78" stroke="#bfe0ff" strokeWidth="3" fill="none" opacity=".7" />
        {/* purple horizontal disc */}
        <ellipse cx="260" cy="500" rx="205" ry="62" transform="rotate(-14 260 500)" fill="url(#gPurpleEdge)" />
        <ellipse cx="262" cy="488" rx="205" ry="60" transform="rotate(-14 262 488)" fill="url(#gPurple)" />
        {/* purple bridge */}
        <path d="M280 440l310-130 110-30-10 40-100 40 20 30-120 50z" fill="url(#gPurple)" />
        <path d="M600 280l140-50-10 34-130 40z" fill="#7f5cf0" opacity=".9" />
        {/* orange plate */}
        <path d="M560 150l60-28 140 270-60 120-70-30z" fill="url(#gOrangeEdge)" />
        <path d="M545 175l90-45 125 240-55 105-95-45z" fill="url(#gOrange)" />
        <path d="M548 178l80-40" stroke="#fff" strokeWidth="2" opacity=".5" />
      </svg>
      <Label className="right-[2%] top-[0%]" line="h-24" text="Optimized training" />
      <Label className="left-[40%] top-[19%]" line="h-0" text="Production inference" side />
      <Label className="bottom-[4%] right-[8%]" line="h-0" text="Cutting-edge research" side />
    </div>
  );
}
function Label({ className, text, side, line }: { className: string; text: string; side?: boolean; line: string }) {
  return (
    <div className={`absolute flex items-center gap-2 ${className}`}>
      <span className={`mono flex items-center gap-2 text-[10.5px] md:text-[11.5px] ${side ? '' : ''}`}><span className="inline-block size-2 rounded-full bg-black" />{text}</span>
      <span className={`hidden w-px bg-black/25 ${line}`} />
    </div>
  );
}
