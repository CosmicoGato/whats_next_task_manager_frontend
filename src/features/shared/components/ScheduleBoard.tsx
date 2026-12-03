type Bar = { label: string; from: number; to: number };
type Lane = { who: string; bars: Bar[] };

/** Days relative to today. Bars before the line are done, crossing it in progress, after it next. */
const LANES: Lane[] = [
    { who: 'AM', bars: [{ label: 'Kickoff', from: -13, to: -7 }, { label: 'Diseño UI', from: -5, to: 3 }, { label: 'Revisión', from: 6, to: 12 }] },
    { who: 'JR', bars: [{ label: 'Modelo de datos', from: -11, to: -2 }, { label: 'API de pagos', from: 1, to: 10 }] },
    { who: 'LC', bars: [{ label: 'Alcance', from: -16, to: -10 }, { label: 'Pruebas QA', from: -6, to: 2 }, { label: 'Integración', from: 5, to: 15 }] },
    { who: 'DP', bars: [{ label: 'Presupuesto', from: -9, to: -3 }, { label: 'Entrega a cliente', from: 8, to: 18 }] },
];

const WEEKS = 5;
const DAYS = WEEKS * 7;
const DAY_MS = 86_400_000;

function isoWeek(date: Date): number {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
    return Math.ceil(((d.getTime() - yearStart) / DAY_MS + 1) / 7);
}

const pct = (day: number) => `${(Math.min(Math.max(day, 0), DAYS) / DAYS) * 100}%`;

function barTone(bar: Bar): string {
    if (bar.to < 0) return 'bg-white/[0.07] text-plum-300/70';
    if (bar.from > 0) return 'border border-dashed border-now-400/70 bg-now-400/10 text-now-200';
    return 'bg-plum-300 text-plum-950 font-semibold';
}

/** Decorative team schedule with today's marker — the "what's next" of every collaborator. */
export function ScheduleBoard() {
    const today = new Date();
    const weekday = (today.getDay() + 6) % 7; // Monday = 0
    const todayIndex = 14 + weekday; // current week is the third column
    const weeks = Array.from({ length: WEEKS }, (_, i) => isoWeek(new Date(today.getTime() + (i - 2) * 7 * DAY_MS)));

    return (
        <figure aria-hidden="true" className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
            <div className="relative pt-8">
                {/* week columns */}
                <div className="ml-11 grid grid-cols-5 border-b border-white/10 pb-2 font-mono text-[0.6875rem] tracking-wide">
                    {weeks.map((week, i) => (
                        <span key={i} className={i === 2 ? 'text-plum-100' : 'text-plum-300/50'}>
                            S{String(week).padStart(2, '0')}
                        </span>
                    ))}
                </div>

                <div className="relative ml-11">
                    <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
                        {weeks.map((week) => (
                            <span key={week} className="border-l border-white/[0.06] first:border-l-0" />
                        ))}
                    </div>

                    {/* today marker */}
                    <div
                        className="absolute -top-[3.6rem] bottom-0 z-10 flex origin-top flex-col items-center motion-safe:animate-now-drop"
                        style={{ left: pct(todayIndex + 0.5), animationDelay: '150ms' }}
                    >
                        <span className="-translate-x-1/2 rounded bg-now-400 px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold tracking-wider text-plum-950 uppercase">
                            Hoy
                        </span>
                        <span className="w-0.5 flex-1 -translate-x-1/2 bg-now-400 shadow-[0_0_12px_var(--color-now-400)]" />
                    </div>

                    <ul className="relative flex flex-col gap-3 py-4">
                        {LANES.map((lane, laneIndex) => (
                            <li key={lane.who} className="relative h-7">
                                <span className="absolute top-1/2 -left-11 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-plum-800 font-display tracking-tight text-[0.625rem] font-bold text-plum-100 ring-2 ring-plum-950">
                                    {lane.who}
                                </span>
                                {lane.bars.map((bar, barIndex) => (
                                    <span
                                        key={bar.label}
                                        className={`absolute inset-y-0 flex origin-left items-center overflow-hidden rounded-md px-2 text-[0.6875rem] whitespace-nowrap motion-safe:animate-bar-grow ${barTone(bar)}`}
                                        style={{
                                            left: pct(todayIndex + bar.from),
                                            width: `calc(${pct(bar.to - bar.from)} - 3px)`,
                                            animationDelay: `${300 + laneIndex * 90 + barIndex * 60}ms`,
                                        }}
                                    >
                                        <span className="truncate">{bar.label}</span>
                                    </span>
                                ))}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <figcaption className="mt-1 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-3 text-[0.6875rem] text-plum-300/80">
                <span className="flex items-center gap-1.5">
                    <i className="h-2 w-3 rounded-sm bg-white/15" /> Terminado
                </span>
                <span className="flex items-center gap-1.5">
                    <i className="h-2 w-3 rounded-sm bg-plum-300" /> En curso
                </span>
                <span className="flex items-center gap-1.5">
                    <i className="h-2 w-3 rounded-sm border border-dashed border-now-400" /> Lo que sigue
                </span>
            </figcaption>
        </figure>
    );
}
