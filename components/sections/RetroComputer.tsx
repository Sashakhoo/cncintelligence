import type { ReactNode } from "react";

/**
 * An original, made-up 1980s desktop terminal drawn in CSS: beige case, curved CRT
 * with scanlines on the left, twin floppy drives and a power light on the right.
 * Whatever is passed as children plays on the screen.
 */
export function RetroComputer({ children }: { children: ReactNode }) {
  return (
    <figure className="relative mx-auto w-full max-w-[52rem]">
      {/* Case */}
      <div className="retro-case relative rounded-[22px] p-3 sm:rounded-[28px] sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[1fr_7.5rem] sm:gap-5">
          {/* Screen bezel */}
          <div className="retro-bezel min-w-0 rounded-[16px] p-2.5 sm:rounded-[20px] sm:p-4">
            <div className="retro-glass relative overflow-hidden rounded-[14px_14px_14px_14px/18px_18px_18px_18px] sm:rounded-[18px/24px]">
              <div className="retro-screen">{children}</div>
              <span
                aria-hidden="true"
                className="retro-scanlines pointer-events-none absolute inset-0"
              />
              <span
                aria-hidden="true"
                className="retro-reflection pointer-events-none absolute inset-0"
              />
            </div>
          </div>

          {/* Drive column (a strip under the screen on phones) */}
          <div
            aria-hidden="true"
            className="flex items-center justify-between gap-3 px-1 sm:flex-col sm:items-stretch sm:justify-start sm:px-0 sm:pt-2"
          >
            <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1">
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#5b5446]">
                CNC·1
              </span>
              <span className="hidden font-mono text-[8px] tracking-[0.18em] text-[#8a8170] sm:block">
                INTELLIGENCE
              </span>
            </div>
            <div className="flex gap-2 sm:mt-6 sm:flex-col sm:gap-3">
              {[0, 1].map((i) => (
                <div key={i} className="retro-drive w-20 rounded-[5px] p-1.5 sm:w-full sm:p-2">
                  <div className="h-1.5 rounded-[2px] bg-[#2a2620] shadow-[inset_0_1px_2px_#000]" />
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="h-1.5 w-3 rounded-[1px] bg-[#c9c0ad]" />
                    <span
                      className={`retro-led size-1.5 rounded-full ${i === 0 ? "retro-led-on" : ""}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden flex-1 flex-col justify-end gap-1.5 sm:flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-[3px] rounded-full bg-[#b9af9a] shadow-[inset_0_1px_1px_#0003]"
                />
              ))}
            </div>
            <div className="flex items-center gap-2 sm:mt-4">
              <span className="retro-power size-2.5 rounded-full" />
              <span className="font-mono text-[8px] tracking-[0.18em] text-[#8a8170]">POWER</span>
            </div>
          </div>
        </div>
      </div>
      {/* Plinth and floor shadow */}
      <div
        aria-hidden="true"
        className="retro-plinth mx-auto h-4 w-[70%] rounded-b-[14px] sm:h-6"
      />
      <div
        aria-hidden="true"
        className="mx-auto -mt-1 h-6 w-[85%] rounded-[50%] bg-[#17212b] opacity-25 blur-xl"
      />
    </figure>
  );
}
