import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { Lang } from '../context/useLang';
import type { Copy } from './content';
import { DampArt, EarlyArt, FreeArt, GuessArt, LockArt, TodayArt, WinterArt } from './Art';
import { useReveal } from './useReveal';
import { Rich } from './Rich';
import { APP_STORE_URL, BADGES, PLAY_URL, RELEASED } from './stores';
import Plus from './icons/plus.svg?react';
import Accessible from './icons/accessibility.svg?react';
import DropSticker from './icons/drop_sticker.svg?react';
import LeafSticker from './icons/leaf_sticker.svg?react';

/** When each part of the hero starts, one after the other. */
const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const ACCESSIBLE = 'accessible';

function Stores({ t, lang }: { t: Copy['hero']; lang: Lang }) {
    // not released: same official images, but nothing to press or to reach with Tab
    const Badge = RELEASED ? 'a' : 'span';
    const soon = t.soon.toLowerCase();
    return (
        <>
            <div className="sc-stores">
                <Badge className="sc-store-apple" href={RELEASED ? APP_STORE_URL : undefined}><img src={BADGES[lang].apple} alt={RELEASED ? t.appStore : `App Store, ${soon}`} /></Badge>
                <Badge className="sc-store-play" href={RELEASED ? PLAY_URL : undefined}><img src={BADGES[lang].play} alt={RELEASED ? t.play : `Google Play, ${soon}`} width="646" height="250" /></Badge>
            </div>
            {!RELEASED && <p className="sc-soon">{t.soon}</p>}
        </>
    );
}

export default function Landing({ t, lang }: { t: Copy; lang: Lang }) {
    useDocumentTitle(t.title);
    const root = useRef<HTMLDivElement>(null);
    useReveal(root);

    const questions = [...t.faq.items, t.faq.accessible];
    const last = questions.length - 1;
    const [open, setOpen] = useState(() => questions.map((_, i) => i === 0));
    // a link to /soilcue#accessible opens its answer on arrival
    const { key, hash } = useLocation();
    useEffect(() => {
        if (hash !== `#${ACCESSIBLE}`) return;
        setOpen(current => current.map((o, i) => o || i === last));
        document.querySelector<HTMLButtonElement>(`#${ACCESSIBLE} button`)?.focus({ preventScroll: true });
    }, [key, hash, last]);

    const { why, watering } = t;
    const tiles = [
        { ...why.early, art: <EarlyArt t={why.early} /> },
        { ...why.learns, art: <DampArt t={why.learns} /> },
        { ...why.winter, art: <WinterArt t={why.winter} /> },
        { ...why.free, art: <FreeArt t={why.free} /> },
    ];

    return (
        <div ref={root}>
            <div className="sc-hero sc-wrap">
                <div className="sc-hero-copy">
                    <h1 className="sc-load" style={at(80)}>{t.hero.title}</h1>
                    <p className="sc-lead sc-load" style={at(160)}>{t.hero.body}</p>
                    <div className="sc-load" style={at(240)}><Stores t={t.hero} lang={lang} /></div>
                    <p className="sc-load" style={at(320)}>
                        <Link className="sc-a11y" to="/soilcue/accessibility">
                            <span className="sc-a11y-mark"><Accessible aria-hidden="true" /></span>
                            <span className="sc-a11y-text"><b>{t.hero.badge}</b> <small>WCAG 2.2 AA</small></span>
                        </Link>
                    </p>
                    <p className="sc-note sc-load" style={at(400)}>{t.hero.note}</p>
                </div>
                <div className="sc-hero-visual sc-load sc-load-card" style={at(480)}>
                    <TodayArt t={t.today} label={t.hero.alt} />
                </div>
            </div>

            <section id="why" className="sc-band sc-why">
                <div className="sc-wrap">
                    <h2 data-anim="reveal">{why.title}</h2>
                    <ul className="sc-grid">
                        {tiles.map((tile, i) => (
                            <li key={i} data-anim="reveal">
                                {tile.art}
                                <h3>{tile.title}</h3>
                                <p>{tile.body}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="sc-watering sc-wrap">
                <div data-anim="reveal">
                    <h2>{watering.title}</h2>
                    <p className="sc-lead">{watering.sub}</p>
                </div>
                <div className="sc-feature">
                    <LockArt t={watering.lock} today={t.today} />
                    <div data-anim="reveal">
                        <h3>{watering.lock.title}</h3>
                        <p>{watering.lock.body}</p>
                    </div>
                </div>
                <div className="sc-feature sc-feature-flip">
                    <GuessArt t={watering.guess} />
                    <div data-anim="reveal">
                        <h3>{watering.guess.title}</h3>
                        <p>{watering.guess.body}</p>
                        <p className="sc-pill">{watering.guess.pill}</p>
                    </div>
                </div>
            </section>

            <section className="sc-band sc-data">
                <div data-anim="reveal">
                    <h2>{t.data.title}</h2>
                    <p className="sc-lead">{t.data.body}</p>
                    <Link to="/soilcue/privacy">{t.data.link}</Link>
                </div>
            </section>

            <section id="questions" className="sc-faq">
                <h2 data-anim="reveal">{t.faq.title}</h2>
                {questions.map((item, i) => (
                    <div key={i} id={i === last ? ACCESSIBLE : undefined} className="sc-question" data-anim="reveal">
                        <h3>
                            <button type="button" aria-expanded={open[i]} aria-controls={`sc-answer-${i}`} onClick={() => setOpen(open.map((o, j) => (j === i ? !o : o)))}>
                                {item.q}
                                <Plus aria-hidden="true" />
                            </button>
                        </h3>
                        <div className="sc-answer" id={`sc-answer-${i}`} data-open={open[i]}>
                            <div><p><Rich text={item.a} /></p></div>
                        </div>
                    </div>
                ))}
            </section>

            <section className="sc-closing">
                <div data-anim="reveal">
                    <DropSticker className="sc-closing-drop" aria-hidden="true" />
                    <LeafSticker className="sc-closing-leaf" aria-hidden="true" />
                    <h2>{t.closing.title}</h2>
                    <p>{t.closing.sub}</p>
                    <Stores t={t.hero} lang={lang} />
                </div>
            </section>
        </div>
    );
}
