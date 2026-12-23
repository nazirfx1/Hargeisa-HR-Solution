export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-16 items-center justify-center overflow-hidden sm:h-24"
    >
      {/* flowing gradient hairlines (two layers, opposite drift) */}
      <div className="divider-line divider-line-a" />
      <div className="divider-line divider-line-b" />

      {/* traveling light comets */}
      <div className="divider-comet divider-comet-a" />
      <div className="divider-comet divider-comet-b" />

      {/* center emblem: rotating conic ring + diamond on frosted chip */}
      <div className="relative z-10 flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
        <span className="divider-ring absolute inset-0 rounded-full" />
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-royal/15 bg-white/80 shadow-sm backdrop-blur-sm dark:border-white/15 dark:bg-white/10 sm:h-10 sm:w-10">
          <span className="divider-diamond block h-2 w-2 rotate-45 rounded-[2px] bg-gradient-to-br from-[#0866E8] to-[#02ABF9]" />
        </span>
      </div>
    </div>
  );
}
