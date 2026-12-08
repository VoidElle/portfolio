import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import portfolio, { PROJECT_CATEGORIES } from '../data/portfolio';
import { useLang } from '../context/useLang';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import ProjectGrid from '../components/ProjectGrid';
import Footer from '../components/Footer';

const Projects = () => {
    const { t } = useLang();
    const headingRef = useRef<HTMLHeadingElement>(null);

    useDocumentTitle(`${t('projects.allTitle')} | Luca Del Corona`);

    useEffect(() => {
        headingRef.current?.focus({ preventScroll: true });
    }, []);

    const groups = PROJECT_CATEGORIES
        .map((category) => ({ category, projects: portfolio.filter((p) => p.category === category) }))
        .filter((group) => group.projects.length > 0);

    return (
        <section className="py-16">
            <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent mb-10">
                {t('projects.back')}
            </Link>
            <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-head text-3xl md:text-5xl font-bold tracking-tight text-fg mb-3 focus:outline-none"
            >
                {t('projects.allTitle')}
            </h1>
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-[520px] mb-6">
                {t('projects.allSub')}
            </p>

            <nav aria-label={t('projects.allTitle') as string} className="flex flex-wrap gap-2 mb-6">
                {groups.map(({ category, projects }) => (
                    <a
                        key={category}
                        href={`#cat-${category}`}
                        className="inline-flex items-center gap-2 rounded-full border border-subtle px-4 py-1.5 text-sm text-muted hover:text-fg hover:border-strong transition-[color,border-color]"
                    >
                        {t(`projects.categories.${category}`)}
                        <span className="text-xs tabular-nums">{projects.length}</span>
                    </a>
                ))}
            </nav>

            {groups.map(({ category, projects }) => (
                <section key={category} id={`cat-${category}`} aria-labelledby={`cat-${category}-title`} className="pt-10 scroll-mt-24">
                    <h2
                        id={`cat-${category}-title`}
                        className="font-head text-xl md:text-2xl font-bold tracking-tight text-fg mb-6"
                    >
                        {t(`projects.categories.${category}`)}
                    </h2>
                    <ProjectGrid projects={projects} sortByStars />
                </section>
            ))}

            <Footer />
        </section>
    );
};

export default Projects;
