import { Link } from 'react-router-dom';

import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE } from '../data/site';
import { Rich } from './Rich';
import Chevron from './icons/chev.svg?react';

export interface Page {
    documentTitle: string;
    title: string;
    updated?: string;
    lead?: string;
    intro?: string;
    /** A heading, then its paragraphs. */
    sections: string[][];
    contact?: string;
    author?: string;
}

/** A page of text: privacy and accessibility. */
export default function Doc({ page: p, mail, back }: { page: Page; mail: string; back: string }) {
    useDocumentTitle(p.documentTitle);

    // at both ends: these pages are long
    const home = <Link className="sc-back" to="/soilcue"><Chevron aria-hidden="true" />{back}</Link>;

    return (
        <article className="sc-privacy">
            {home}
            <h1>{p.title}</h1>
            {p.updated && <p className="sc-updated">{p.updated}</p>}
            {p.lead && <p><strong>{p.lead}</strong> {p.intro}</p>}
            {p.sections.map(([heading, ...paragraphs], i) => (
                <section key={i}>
                    <h2>{heading}</h2>
                    {paragraphs.map((text, j) => <p key={j}><Rich text={text} /></p>)}
                </section>
            ))}
            {p.contact && (
                <>
                    <h2>{p.contact}</h2>
                    <p>{p.author} <a href={mail}>{SITE.email}</a></p>
                </>
            )}
            {home}
        </article>
    );
}
