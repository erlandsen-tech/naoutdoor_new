export type ProgramItem = {
  time: string;
  title: string;
  details?: React.ReactNode[];
};

export type ProgramDay = {
  heading: string;
  date?: string;
  items: ProgramItem[];
};

export default function ProgramSchedule({ days }: { days: ProgramDay[] }) {
  return (
    <ol className="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-10">
      {days.map((day) => (
        <li
          key={day.heading}
          className="rounded-[14px] border border-espresso/10 bg-white/70 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-6"
        >
          <div className="flex items-baseline justify-between gap-3 border-b border-espresso/10 pb-3">
            <h2
              className="first-letter:uppercase"
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "var(--fs-title)",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                margin: 0,
              }}
            >
              {day.heading}
            </h2>
            {day.date && (
              <span
                className="label text-espresso/70"
                style={{ fontSize: "11px", letterSpacing: "0.2em" }}
              >
                {day.date}
              </span>
            )}
          </div>
          <ul className="mt-3 flex flex-col gap-3">
            {day.items.map((item) => (
              <li
                key={`${item.time}-${item.title}`}
                className="flex items-baseline gap-4"
              >
                <span
                  className="label shrink-0 text-sunset-deep tabular-nums"
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.14em",
                    minWidth: "4.5rem",
                  }}
                >
                  {item.time}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-fraunces), serif",
                    fontSize: "var(--fs-body)",
                    lineHeight: "1.5",
                  }}
                >
                  {item.title}
                  {item.details?.map((detail, i) => (
                    <span
                      key={i}
                      className="block text-ink/75"
                      style={{ fontSize: "var(--fs-body-s)" }}
                    >
                      {detail}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
