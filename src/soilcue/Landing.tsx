import { useState } from 'react';

import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE } from '../data/site';
import type { Copy } from './content';
import { DampArt, EarlyArt, FreeArt, GuessArt, LockArt, TodayArt, WinterArt } from './Art';
import Plus from './icons/plus.svg?react';
import DropSticker from './icons/drop_sticker.svg?react';
import LeafSticker from './icons/leaf_sticker.svg?react';

export default function Landing({ t, mail }: { t: Copy; mail: string }) {
    useDocumentTitle(t.title);
    const [open, setOpen] = useState([true, false, false, false]);
    const { why, watering } = t;
    const tiles = [
        { ...why.early, art: <EarlyArt t={why.early} /> },
        { ...why.learns, art: <DampArt t={why.learns} /> },
        { ...why.winter, art: <WinterArt t={why.winter} /> },
        { ...why.free, art: <FreeArt t={why.free} /> },
    ];

    return (
        <>
            <div className="sc-hero sc-wrap">
                <div className="sc-hero-copy">
                    <h1>{t.hero.title}</h1>
                    <p className="sc-lead">{t.hero.body}</p>
                    <p className="sc-pill">{t.hero.soon}</p>
                    <p className="sc-note">{t.hero.note}</p>
                </div>
                <figure className="sc-hero-visual">
                    <TodayArt t={t.today} label={t.hero.alt} />
                    <figcaption>{t.hero.caption}</figcaption>
                </figure>
            </div>

            <section id="why" className="sc-band sc-why">
                <div className="sc-wrap">
                    <h2>{why.title}</h2>
                    <ul className="sc-grid">
                        {tiles.map(tile => (
                            <li key={tile.title}>
                                {tile.art}
                                <h3>{tile.title}</h3>
                                <p>{tile.body}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="sc-watering sc-wrap">
                <div>
                    <h2>{watering.title}</h2>
                    <p className="sc-lead">{watering.sub}</p>
                </div>
                <div className="sc-feature">
                    <LockArt t={watering.lock} today={t.today} />
                    <div>
                        <h3>{watering.lock.title}</h3>
                        <p>{watering.lock.body}</p>
                    </div>
                </div>
                <div className="sc-feature sc-feature-flip">
                    <GuessArt t={watering.guess} />
                    <div>
                        <h3>{watering.guess.title}</h3>
                        <p>{watering.guess.body}</p>
                        <p className="sc-pill">{watering.guess.pill}</p>
                    </div>
                </div>
            </section>

            <section id="accessibility" className="sc-band sc-access">
                <div className="sc-wrap">
                    <h2>{t.accessibility.title}</h2>
                    <div className="sc-card">
                        <p>{t.accessibility.body} <a href={mail}>{SITE.email}</a>.</p>
                    </div>
                </div>
            </section>

            <section id="questions" className="sc-faq">
                <h2>{t.faq.title}</h2>
                {t.faq.items.map((item, i) => (
                    <div key={i} className="sc-question">
                        <button type="button" aria-expanded={open[i]} aria-controls={`sc-answer-${i}`} onClick={() => setOpen(open.map((o, j) => (j === i ? !o : o)))}>
                            {item.q}
                            <Plus aria-hidden="true" />
                        </button>
                        <div className="sc-answer" id={`sc-answer-${i}`}>
                            <div><p>{item.a}</p></div>
                        </div>
                    </div>
                ))}
            </section>

            <section className="sc-closing">
                <div>
                    <DropSticker className="sc-closing-drop" aria-hidden="true" />
                    <LeafSticker className="sc-closing-leaf" aria-hidden="true" />
                    <h2>{t.closing.title}</h2>
                    <p>{t.closing.sub}</p>
                    <p className="sc-pill">{t.hero.soon}</p>
                </div>
            </section>
        </>
    );
}
