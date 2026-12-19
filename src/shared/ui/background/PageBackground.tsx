import { cn } from "@/shared/lib/utils";

interface PageBackgroundProps {
  className?: string;
}

export function PageBackground({ className }: PageBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        "-z-10 overflow-hidden",
        "bg-[#0C0F14]",
        className,
      )}
    >
      {/* Yellow Glow */}

      <div
        className="
          absolute
          top-[18%] left-[5%]
          h-[550px] w-[550px]
          rounded-full
          bg-[#FFCC00]/15
          blur-[160px]
        "
      />

      {/* Blue Glow */}

      <div
        className="
          absolute
          top-[28%] right-[4%]
          h-[600px] w-[600px]
          rounded-full
          bg-[#2563EB]/25
          blur-[170px]
        "
      />

      {/* Red Glow */}

      <div
        className="
          absolute
          top-[42%] left-[22%]
          h-[650px] w-[650px]
          rounded-full
          bg-[#EF4444]/20
          blur-[180px]
        "
      />

      {/* Purple Glow */}

      <div
        className="
          absolute
          top-[65%] -left-[10%]
          h-[500px] w-[500px]
          rounded-full
          bg-[#7C3AED]/15
          blur-[170px]
        "
      />

      {/* Bottom Blue Glow */}

      <div
        className="
          absolute
          right-[10%] bottom-[5%]
          h-[500px] w-[500px]
          rounded-full
          bg-[#2563EB]/10
          blur-[160px]
        "
      />
    </div>
  );
}
