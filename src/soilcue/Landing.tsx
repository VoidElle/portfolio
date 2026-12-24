import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { Lang } from '../context/useLang';
import type { Copy } from './content';
import { DampArt, EarlyArt, FreeArt, GuessArt, LockArt, Monstera, Pic, Soil, TodayArt, WinterArt } from './Art';
import { useReveal } from './useReveal';
import { Rich } from './Rich';
import { APP_STORE_URL, BADGES, PLAY_URL, RELEASED } from './stores';
import Plus from './icons/plus.svg?react';
import Accessible from './icons/accessibility.svg?react';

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

    return (
        <div ref={root} className="sc-landing">
            <div className="sc-hero sc-dark">
                <div className="sc-wrap sc-hero-grid">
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
                        <Pic name="drop" className="sc-deco sc-hero-drop" eager />
                        <Pic name="drop" className="sc-deco sc-hero-drop-small" eager />
                        <TodayArt t={t.today} label={t.hero.alt} />
                    </div>
                    <div className="sc-hero-shelf">
                        <Pic name="pothos-pink" className="sc-deco sc-hero-pothos" />
                        <Monstera className="sc-deco sc-hero-monstera" eager />
                        <Pic name="jade" className="sc-deco sc-hero-jade" eager />
                        <Pic name="lithops-awake" className="sc-deco sc-hero-lithops" />
                        <Pic name="snake-plant" className="sc-deco sc-hero-snake" eager />
                    </div>
                </div>
            </div>

            <section id="why" className="sc-why">
                <Soil desktop={1} mobile={1} eager />
                <h2 data-anim="reveal">{why.title}</h2>
                <ul className="sc-news">
                    <li className="sc-early">
                        <div data-anim="reveal">
                            <h3>{why.early.title}</h3>
                            <p>{why.early.body}</p>
                        </div>
                        <EarlyArt t={why.early} />
                    </li>
                    <li className="sc-damp">
                        <Soil mobile={2} />
                        <div data-anim="reveal">
                            <h3>{why.learns.title}</h3>
                            <p>{why.learns.body}</p>
                        </div>
                        <DampArt t={why.learns} />
                    </li>
                    <li className="sc-winter sc-dark">
                        <Soil desktop={2} mobile={3} />
                        <div className="sc-wrap sc-winter-wrap">
                            <div data-anim="reveal" className="sc-winter-text">
                                <h3>{why.winter.title}</h3>
                                <p>{why.winter.body}</p>
                            </div>
                            <WinterArt t={why.winter} />
                            <div className="sc-sleepers" aria-hidden="true">
                                <Pic name="zzz" className="sc-zzz" />
                                <Pic name="lithops-asleep" className="sc-deco sc-asleep" />
                            </div>
                            <Pic name="moon" className="sc-moon" />
                            {[1, 2, 3, 4, 5, 6, 7].map(n => <Pic key={n} name="snowflake" className={`sc-snow sc-snow-${n}`} />)}
                        </div>
                    </li>
                    <li className="sc-free">
                        <Soil desktop={3} mobile={4} />
                        <div className="sc-wrap sc-free-wrap">
                            <div data-anim="reveal" className="sc-free-text">
                                <h3>{why.free.title}</h3>
                                <p>{why.free.body}</p>
                                <p className="sc-only-read">{why.free.none}</p>
                            </div>
                            <div className="sc-free-art">
                                <FreeArt t={why.free} />
                                <Pic name="pothos-blue" className="sc-deco sc-free-pothos" />
                                <Pic name="snake-plant" className="sc-deco sc-free-snake" />
                            </div>
                        </div>
                    </li>
                </ul>
            </section>

            <section className="sc-easy">
                <div className="sc-easy-part">
                    <Soil desktop={4} mobile={5} />
                    <div className="sc-wrap sc-split">
                        <h2 data-anim="reveal">{watering.title}</h2>
                        <div data-anim="reveal" className="sc-split-text">
                            <h3>{watering.lock.title}</h3>
                            <p>{watering.lock.body}</p>
                        </div>
                        <div className="sc-split-art sc-lock-art">
                            <LockArt t={watering.lock} today={t.today} />
                            <Monstera className="sc-deco sc-lock-monstera" leaf={false} />
                        </div>
                    </div>
                </div>
                <div className="sc-pot-part">
                    <Soil desktop={5} mobile={6} />
                    <div className="sc-wrap sc-split">
                        <div data-anim="reveal" className="sc-split-text">
                            <h3>{watering.guess.title}</h3>
                            <p>{watering.guess.body}</p>
                        </div>
                        <div className="sc-split-art"><GuessArt t={watering.guess} /></div>
                    </div>
                </div>
            </section>

            <section className="sc-data">
                <Soil desktop={6} mobile={7} />
                <div className="sc-wrap sc-data-wrap">
                    <div data-anim="reveal" className="sc-card sc-data-card">
                        <h2>{t.data.title}</h2>
                        <p>{t.data.body}</p>
                        <Link to="/soilcue/privacy">{t.data.link}</Link>
                    </div>
                    <Pic name="snake-plant" className="sc-deco sc-data-snake" />
                    <Pic name="pothos-pink" className="sc-deco sc-data-pothos" />
                </div>
            </section>

            <section id="questions" className="sc-faq">
                <Soil desktop={7} mobile={8} />
                <div className="sc-wrap">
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
                </div>
            </section>

            <section className="sc-closing sc-dark">
                <Soil desktop={8} mobile={9} />
                <div className="sc-wrap sc-closing-wrap">
                    <div data-anim="reveal" className="sc-closing-text">
                        <h2>{t.closing.title}</h2>
                        <p>{t.closing.sub}</p>
                        <Stores t={t.hero} lang={lang} />
                    </div>
                    <Pic name="drop" className="sc-deco sc-closing-drop" />
                    <Pic name="drop" className="sc-deco sc-closing-drop-small" />
                    <div className="sc-closing-shelf">
                        <Pic name="pothos-pink" className="sc-deco sc-end-pothos" />
                        <Pic name="jade" className="sc-deco sc-end-jade" />
                        <Monstera className="sc-deco sc-end-monstera" />
                        <Pic name="lithops-awake" className="sc-deco sc-end-lithops" />
                        <Pic name="snake-plant" className="sc-deco sc-end-snake" />
                        <Pic name="pothos-blue" className="sc-deco sc-end-blue" />
                    </div>
                </div>
            </section>
            <div className="sc-ground"><Soil desktop={9} mobile={10} /></div>
        </div>
    );
}
