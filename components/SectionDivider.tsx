export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-14 items-center justify-center overflow-hidden sm:h-20"
    >
      {/* base hairline */}
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-royal/25 to-transparent" />

      {/* traveling light beams */}
      <div className="divider-beam absolute left-0 top-1/2 h-[3px] w-1/3 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#02ABF9] to-transparent blur-[1px]" />
      <div className="divider-beam-slow absolute left-0 top-1/2 h-px w-1/4 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#0866E8]/70 to-transparent" />

      {/* center diamond */}
      <div className="divider-diamond relative z-10 h-2.5 w-2.5 rotate-45 rounded-[3px] bg-gradient-to-br from-[#0866E8] to-[#02ABF9] shadow-[0_0_12px_rgba(2,171,249,0.55)]" />
    </div>
  );
}
