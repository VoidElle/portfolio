import { Link } from 'react-router-dom';

/** Copy with links written as [text](href). Paths stay inside the app. */
export function Rich({ text }: { text: string }) {
    // split with two groups: plain, label, href, plain, label, href, …
    const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/);
    return parts.map((part, i) => {
        if (i % 3 === 0) return part;
        if (i % 3 === 2) return null;
        const href = parts[i + 1];
        return href.startsWith('/') ? <Link key={i} to={href}>{part}</Link> : <a key={i} href={href}>{part}</a>;
    });
}
