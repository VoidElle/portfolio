// Decorative HTML/CSS drawings: the text beside each one already carries its meaning.
// Nothing in here is interactive; the "buttons" are spans.
import type { CSSProperties } from 'react';
import type { Copy } from './content';
import Sprout from './icons/sprout.svg?react';
import AppIcon from './icons/app_icon.svg?react';
import Drop from './icons/drop.svg?react';
import Check from './icons/check.svg?react';
import Chevron from './icons/chev.svg?react';
import Pot from './icons/pot.svg?react';
import DropSticker from './icons/drop_sticker.svg?react';
import LeafSticker from './icons/leaf_sticker.svg?react';

/** `--d`: this piece's place in its drawing's timeline (see soilcue.css). */
const nth = (i: number, stepMs: number, fromMs = 0) => ({ '--d': `${fromMs + i * stepMs}ms` }) as CSSProperties;

export function TodayArt({ t, label }: { t: Copy['today']; label: string }) {
    return (
        <div className="sc-today" role="img" aria-label={label}>
            <LeafSticker className="sc-today-leaf" />
            <div className="sc-thirsty">
                <span className="sc-thirsty-label">{t.label}</span>
                <span className="sc-thirsty-title">{t.name}<br />{t.needs}</span>
                <span className="sc-thirsty-every">{t.every}</span>
                <span className="sc-days">
                    {Array.from({ length: 9 }, (_, i) => <Drop key={i} style={nth(i, 40, 640)} />)}
                    {t.day}
                </span>
                <span className="sc-actions">
                    <span className="sc-btn sc-btn-sprout">{t.watered}</span>
                    <span className="sc-btn sc-btn-ghost">{t.damp}</span>
                </span>
            </div>
            <div className="sc-plants">
                {t.plants.map(plant => (
                    <div key={plant.name} className="sc-plant">
                        <span className="sc-plant-icon"><Sprout /></span>
                        <span className="sc-plant-name"><b>{plant.name}</b><small>{plant.every}</small></span>
                        <span className="sc-plant-status">{plant.status}</span>
                    </div>
                ))}
            </div>
            <DropSticker className="sc-today-drop" />
        </div>
    );
}

export function EarlyArt({ t }: { t: Copy['why']['early'] }) {
    return (
        <div data-anim="enter" className="sc-art sc-art-early" aria-hidden="true">
            <span className="sc-old">{t.old}</span>
            <Chevron className="sc-chevron" />
            <span className="sc-done">
                <span className="sc-done-check"><Check /></span>
                <span><b>{t.done}</b><br />{t.next}</span>
            </span>
        </div>
    );
}

export function DampArt({ t }: { t: Copy['why']['learns'] }) {
    return (
        <div data-anim="enter" className="sc-art sc-art-damp" aria-hidden="true">
            <span className="sc-steps">{t.days.map((day, i) => <span key={i} style={nth(i, 67.5)}>{day}</span>)}</span>
            <span className="sc-pill sc-pill-small">{t.pill}</span>
        </div>
    );
}

const MONTH_HEIGHTS = [28, 34, 48, 68, 88, 108, 124, 116, 88, 62, 40, 24];

export function WinterArt({ t }: { t: Copy['why']['winter'] }) {
    return (
        <div data-anim="enter" className="sc-art sc-art-winter" aria-hidden="true">
            <DropSticker className="sc-winter-drop" />
            <span className="sc-months">
                {t.months.map((month, i) => (
                    <span key={i}><i style={{ height: MONTH_HEIGHTS[i], ...nth(i, 22.5) }} />{month}</span>
                ))}
            </span>
            <span className="sc-pill sc-pill-small">{t.pill}</span>
        </div>
    );
}

export function FreeArt({ t }: { t: Copy['why']['free'] }) {
    return (
        <div data-anim="enter" className="sc-art sc-art-free" aria-hidden="true">
            <span className="sc-free">{t.free}</span>
            <span className="sc-struck">{t.struck.map((word, i) => <s key={i} style={nth(i, 90, 180)}>{word}</s>)}</span>
        </div>
    );
}

export function LockArt({ t, today }: { t: Copy['watering']['lock']; today: Copy['today'] }) {
    return (
        <div data-anim="reveal enter" className="sc-panel sc-panel-lock" aria-hidden="true">
            <LeafSticker className="sc-lock-leaf" />
            <div className="sc-notification">
                <span className="sc-notification-app">
                    <span className="sc-mark sc-mark-small"><AppIcon /></span>
                    Soilcue<span>{t.now}</span>
                </span>
                <b>{t.heading}</b>
                <small>{t.text}</small>
                <span className="sc-actions">
                    <span className="sc-btn sc-btn-sprout">{today.watered}</span>
                    <span className="sc-btn sc-btn-white">{today.damp}</span>
                </span>
            </div>
        </div>
    );
}

export function GuessArt({ t }: { t: Copy['watering']['guess'] }) {
    return (
        <div data-anim="reveal enter" className="sc-panel sc-panel-guess" aria-hidden="true">
            <div className="sc-pots">
                {t.pots.map((pot, i) => (
                    <span key={i} className={i === 1 ? 'sc-pot sc-pot-selected' : 'sc-pot'}>
                        <Pot />
                        {pot}
                        {i === 1 && <span className="sc-pot-check"><Check /></span>}
                    </span>
                ))}
            </div>
            <div className="sc-guess"><small>{t.label}</small>{t.value}</div>
        </div>
    );
}
