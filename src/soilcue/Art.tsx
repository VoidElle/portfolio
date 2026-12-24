// Decorative drawings: the text beside each one already carries its meaning.
// Nothing in here is interactive; the "buttons" are spans.
import type { CSSProperties } from 'react';
import type { Copy } from './content';
import Sprout from './icons/sprout.svg?react';
import AppIcon from './icons/app_icon.svg?react';
import Drop from './icons/drop.svg?react';
import Check from './icons/check.svg?react';
import Chevron from './icons/chev.svg?react';
import Plus from './icons/plus.svg?react';
import DropSticker from './icons/drop_sticker.svg?react';
import LeafSticker from './icons/leaf_sticker.svg?react';

/** Files made by scripts/soilcue-plants.mjs; never inlined in the script, some are heavy. */
const FILES = import.meta.glob<string>('./plants/*.svg', { eager: true, query: '?no-inline', import: 'default' });
const file = (name: string) => FILES[`./plants/${name}.svg`];

/** Natural sizes; CSS sets the width and leaves the height to the file. */
const SIZES = {
    'arrow-curve': [159, 54], drop: [62, 82], jade: [164, 214],
    'lithops-asleep': [144, 146], 'lithops-awake': [109, 111], 'monstera-leaf': [401, 465], 'monstera-plant': [401, 465],
    moon: [74, 95], 'pot-ceramic': [139, 189], 'pot-plastic': [124, 201], 'pot-terracotta': [126, 247],
    'pothos-blue': [205, 233], 'pothos-pink': [188, 213], 'snake-plant': [137, 254], snowflake: [30, 26],
    'step-sprout': [71, 87], zzz: [77, 76],
};

export function Pic({ name, className, eager }: { name: keyof typeof SIZES; className?: string; eager?: boolean }) {
    const [width, height] = SIZES[name];
    return <img className={className} src={file(name)} alt="" width={width} height={height} loading={eager ? undefined : 'lazy'} />;
}

/** The plant, and behind it the folded leaf as a file of its own, so that it can rise. */
export function Monstera({ className = '', eager, leaf = true }: { className?: string; eager?: boolean; leaf?: boolean }) {
    return (
        <span className={`sc-monstera ${className}`}>
            {leaf && <Pic name="monstera-leaf" className="sc-leaf" eager={eager} />}
            <Pic name="monstera-plant" eager={eager} />
        </span>
    );
}

/** For each band: its height, and a row of it that is soil at every x, where the two colours meet. */
const DESKTOP = [[92, 46], [91, 46], [90, 45], [89, 44], [93, 48], [118, 60], [90, 45], [95, 47], [94, 47]];
const MOBILE = [[54, 27], [51, 26], [54, 27], [54, 27], [49, 26], [47, 24], [87, 45], [50, 26], [42, 21], [46, 22]];

/** The soil between two sections, astride the top edge of its parent. Numbers count from the top of each layout. */
export function Soil({ desktop, mobile, eager }: { desktop?: number; mobile: number; eager?: boolean }) {
    const two = (n: number) => String(n).padStart(2, '0');
    const [mh, mm] = MOBILE[mobile - 1];
    const [dh, dm] = desktop ? DESKTOP[desktop - 1] : [mh, mm];
    return (
        <picture className={desktop ? 'sc-soil' : 'sc-soil sc-soil-narrow'} style={{ '--mh': `${mh}px`, '--mm': `${mm}px`, '--dh': `${dh}px`, '--dm': `${dm}px` } as CSSProperties}>
            {desktop && <source media="(min-width: 48em)" srcSet={file(`soil-desktop-${two(desktop)}`)} />}
            <img src={file(`soil-mobile-${two(mobile)}`)} alt="" width="390" height={mh} loading={eager ? undefined : 'lazy'} />
        </picture>
    );
}

export function TodayArt({ t, label }: { t: Copy['today']; label: string }) {
    return (
        <div className="sc-today" role="img" aria-label={label}>
            <div className="sc-phone">
                <span className="sc-status">{t.time}<i /></span>
                <span className="sc-phone-head">
                    <span><b>{t.heading}</b><small>{t.date}</small></span>
                    <span className="sc-phone-add"><Plus /></span>
                </span>
                <span className="sc-calm">
                    <LeafSticker />
                    <small>{t.allGood}</small>
                    <b>{t.nothing}</b>
                    <span>{t.next}</span>
                </span>
                <b className="sc-next">{t.nextUp}</b>
                <div className="sc-plants">
                    {t.plants.map(plant => (
                        <div key={plant.name} className="sc-plant">
                            <span className="sc-plant-icon"><Sprout /></span>
                            <span className="sc-plant-name"><b>{plant.name}</b><small>{plant.every}</small></span>
                            <span className="sc-plant-status">{plant.status}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div data-anim="enter" className="sc-thirsty">
                <LeafSticker className="sc-thirsty-leaf" />
                <DropSticker className="sc-thirsty-drop" />
                <span className="sc-thirsty-label">{t.label}</span>
                <span className="sc-thirsty-title">{t.name}<br />{t.needs}</span>
                <span className="sc-thirsty-every">{t.every}</span>
                <span className="sc-days">
                    {Array.from({ length: 9 }, (_, i) => <Drop key={i} style={{ '--i': i } as CSSProperties} />)}
                    {t.day}
                </span>
                <span className="sc-actions">
                    <span className="sc-btn sc-btn-sprout">{t.watered}</span>
                    <span className="sc-btn sc-btn-ghost">{t.damp}</span>
                </span>
            </div>
        </div>
    );
}

export function EarlyArt({ t }: { t: Copy['why']['early'] }) {
    return (
        <div data-anim="enter" className="sc-early-art" aria-hidden="true">
            <span className="sc-card sc-early-card">
                <span className="sc-old" data-text={t.old}>{t.old}</span>
                <Chevron className="sc-chevron" />
                <span className="sc-done">
                    <span className="sc-done-check"><Check /></span>
                    <span><b>{t.done}</b><br />{t.next}</span>
                </span>
            </span>
            <span className="sc-watered sc-deco sc-grow sc-stagger">
                {[0, 1, 2].map(i => <Pic key={i} name="drop" className="sc-rain-drop" />)}
                <Monstera />
            </span>
        </div>
    );
}

export function DampArt({ t }: { t: Copy['why']['learns'] }) {
    return (
        <div data-anim="enter" className="sc-damp-art" aria-hidden="true">
            <span className="sc-caption">{t.pill}<Pic name="arrow-curve" /></span>
            <span className="sc-steps sc-stagger">
                {t.days.map((day, i) => <span key={i} className="sc-step"><Pic name="step-sprout" className="sc-grow" /><b>{day}</b></span>)}
                <Pic name="jade" className="sc-deco sc-grow sc-damp-jade" />
            </span>
        </div>
    );
}

// pixels of the desktop drawing; narrower layouts scale them
const MONTH_HEIGHTS = [29, 35, 48, 66, 86, 108, 123, 114, 88, 62, 40, 22];

export function WinterArt({ t }: { t: Copy['why']['winter'] }) {
    return (
        <div data-anim="enter" className="sc-card sc-winter-card" aria-hidden="true">
            <span className="sc-months">
                {t.months.map((month, i) => (
                    <span key={i} className={i === 11 || i < 2 ? 'sc-month-rest' : i > 4 && i < 8 ? 'sc-month-high' : undefined}>
                        <i style={{ '--h': MONTH_HEIGHTS[i], '--i': i } as CSSProperties} />{month}
                    </span>
                ))}
            </span>
            <span className="sc-winter-pill">{t.pill}</span>
        </div>
    );
}

export function FreeArt({ t }: { t: Copy['why']['free'] }) {
    return (
        <div className="sc-card sc-free-card" aria-hidden="true">
            <span className="sc-free-tag">{t.free}</span>
            <span className="sc-struck sc-stagger">{t.struck.map((word, i) => <s key={i} data-text={word}>{word}</s>)}</span>
        </div>
    );
}

export function LockArt({ t, today }: { t: Copy['watering']['lock']; today: Copy['today'] }) {
    return (
        <div className="sc-card sc-notification" aria-hidden="true">
            <span className="sc-notification-app">
                <span className="sc-mark sc-mark-small"><AppIcon /></span>
                <b>Soilcue</b><span>{t.now}</span>
            </span>
            <b className="sc-notification-title">{t.heading}</b>
            <small>{t.text}</small>
            <span className="sc-actions">
                <span className="sc-btn sc-btn-sprout">{today.watered}</span>
                <span className="sc-btn sc-btn-white">{today.damp}</span>
            </span>
        </div>
    );
}

const POTS = ['pot-plastic', 'pot-terracotta', 'pot-ceramic'] as const;

export function GuessArt({ t }: { t: Copy['watering']['guess'] }) {
    return (
        <div data-anim="enter" className="sc-guess-art" aria-hidden="true">
            <div className="sc-card sc-guess"><small>{t.label}</small>{t.value}</div>
            <div className="sc-pots sc-stagger">
                {t.pots.map((pot, i) => (
                    <span key={i} className={`sc-pot sc-${POTS[i]}`}><Pic name={POTS[i]} className="sc-deco sc-grow" /><span>{pot}</span></span>
                ))}
            </div>
        </div>
    );
}
