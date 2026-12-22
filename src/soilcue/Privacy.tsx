import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SITE } from '../data/site';
import type { Copy } from './content';

export default function Privacy({ t, mail }: { t: Copy; mail: string }) {
    const p = t.privacy;
    useDocumentTitle(p.documentTitle);

    return (
        <article className="sc-privacy">
            <h1>{p.title}</h1>
            <p className="sc-updated">{p.updated}</p>
            <p><strong>{p.lead}</strong> {p.intro}</p>
            {p.sections.map(([heading, body]) => (
                <section key={heading}>
                    <h2>{heading}</h2>
                    <p>{body}</p>
                </section>
            ))}
            <h2>{p.contact}</h2>
            <p>{p.author} <a href={mail}>{SITE.email}</a></p>
        </article>
    );
}
