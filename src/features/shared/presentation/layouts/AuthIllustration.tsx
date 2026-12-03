/**
 * Isometric decorations for the auth screens: schedule bars and the amber "now" marker
 * standing on plum platforms. Purely decorative.
 */

type Point = readonly [number, number];
type BoxProps = {
    origin: Point;
    x: number;
    y: number;
    z?: number;
    w: number;
    d: number;
    h: number;
    top: string;
    front: string;
    side: string;
};

/** Isometric projection: x runs down-right, y runs up-right, z runs up. */
const project = ([ox, oy]: Point, x: number, y: number, z: number): Point => [ox + 2 * x + 2 * y, oy + x - y - z];
const points = (...ps: Point[]) => ps.map((pt) => pt.join(',')).join(' ');

function IsoBox({ origin, x, y, z = 0, w, d, h, top, front, side }: BoxProps) {
    const p = (px: number, py: number, pz: number) => project(origin, px, py, pz);
    const zt = z + h;

    return (
        <g>
            <polygon className={top} points={points(p(x, y, zt), p(x + w, y, zt), p(x + w, y + d, zt), p(x, y + d, zt))} />
            <polygon className={front} points={points(p(x, y, z), p(x + w, y, z), p(x + w, y, zt), p(x, y, zt))} />
            <polygon className={side} points={points(p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, zt), p(x + w, y, zt))} />
        </g>
    );
}

const PLATFORM = {
    top: 'fill-plum-100 dark:fill-plum-900/70',
    front: 'fill-plum-200 dark:fill-plum-950',
    side: 'fill-plum-300 dark:fill-plum-900',
};
const PLUM = { top: 'fill-plum-400', front: 'fill-plum-600', side: 'fill-plum-500' };
const PLUM_DEEP = { top: 'fill-plum-600', front: 'fill-plum-800', side: 'fill-plum-700' };
const NOW = { top: 'fill-now-300', front: 'fill-now-500', side: 'fill-now-400' };
const MIST = {
    top: 'fill-mist-200 dark:fill-mist-700',
    front: 'fill-mist-300 dark:fill-mist-800',
    side: 'fill-mist-100 dark:fill-mist-600',
};

const ORIGIN: Point = [20, 250];
const PLATFORM_H = 24;

/** Left corner: an upright schedule board with bars and the "now" line. */
function BoardScene() {
    // The board's visible face sits at x = 24; bars run along y at a given height z.
    const bars = [
        { y: [22, 40], z: 150, className: 'stroke-plum-300 dark:stroke-plum-500' },
        { y: [34, 58], z: 128, className: 'stroke-plum-600 dark:stroke-plum-400' },
        { y: [50, 68], z: 106, className: 'stroke-now-400' },
        { y: [26, 44], z: 84, className: 'stroke-plum-200 dark:stroke-plum-700' },
        { y: [44, 62], z: 62, className: 'stroke-plum-400 dark:stroke-plum-600' },
    ];
    const [nx1, ny1] = project(ORIGIN, 24.5, 47, 168);
    const [nx2, ny2] = project(ORIGIN, 24.5, 47, 40);

    return (
        <>
            <IsoBox origin={ORIGIN} x={-10} y={0} w={120} d={100} h={PLATFORM_H} {...PLATFORM} />
            <IsoBox
                origin={ORIGIN}
                x={20}
                y={15}
                z={PLATFORM_H}
                w={4}
                d={62}
                h={150}
                top="fill-mist-100 dark:fill-mist-700"
                front="fill-mist-200 dark:fill-mist-800"
                side="fill-white dark:fill-mist-900"
            />
            {bars.map(({ y, z, className }) => {
                const [x1, y1] = project(ORIGIN, 24, y[0], z);
                const [x2, y2] = project(ORIGIN, 24, y[1], z);
                return <line key={z} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={9} strokeLinecap="round" className={className} />;
            })}
            <line x1={nx1} y1={ny1} x2={nx2} y2={ny2} strokeWidth={2.5} strokeLinecap="round" className="stroke-now-500" />
            <IsoBox origin={ORIGIN} x={62} y={58} z={PLATFORM_H} w={24} d={24} h={24} {...PLUM} />
            <IsoBox origin={ORIGIN} x={92} y={46} z={PLATFORM_H} w={14} d={14} h={14} {...MIST} />
            <IsoBox origin={ORIGIN} x={70} y={20} z={PLATFORM_H} w={18} d={18} h={42} {...NOW} />
        </>
    );
}

/** Right corner: the app logo in 3D — three staggered bars floating around the "now" post. */
function StepsScene() {
    const z = PLATFORM_H;
    return (
        <>
            <IsoBox origin={ORIGIN} x={-10} y={0} w={120} d={100} h={PLATFORM_H} {...PLATFORM} />
            <IsoBox origin={ORIGIN} x={6} y={62} z={z + 76} w={44} d={12} h={12} {...MIST} />
            <IsoBox origin={ORIGIN} x={48} y={50} z={z} w={3} d={3} h={130} {...NOW} />
            <IsoBox origin={ORIGIN} x={14} y={10} z={z} w={16} d={16} h={16} {...PLUM_DEEP} />
            <IsoBox origin={ORIGIN} x={26} y={40} z={z + 44} w={50} d={12} h={12} {...PLUM} />
            <IsoBox origin={ORIGIN} x={52} y={18} z={z + 12} w={44} d={12} h={12} {...NOW} />
        </>
    );
}

type Props = {
    variant: 'board' | 'steps';
    className?: string;
};

export function AuthIllustration({ variant, className = '' }: Props) {
    return (
        <svg
            viewBox="0 0 480 360"
            aria-hidden="true"
            focusable="false"
            className={className}
            style={variant === 'steps' ? { transform: 'scaleX(-1)' } : undefined}
        >
            {variant === 'board' ? <BoardScene /> : <StepsScene />}
        </svg>
    );
}
