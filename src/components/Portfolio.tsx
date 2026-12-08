import React from 'react';
import { Link } from 'react-router-dom';

import portfolio from "../data/portfolio";
import ProjectGrid from "./ProjectGrid";
import { useLang } from '../context/useLang';

// Avvale + the 5 most recent projects; the rest live on /projects.
const INITIAL_COUNT = 6;

const Portfolio: React.FC = () => {
    const { t } = useLang();

    return (
        <section id="projects" className="py-20 border-t border-subtle">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-accent mb-3">
                {t('projects.label')}
            </p>
            <h2 className="font-head text-2xl md:text-4xl font-bold tracking-tight text-fg mb-2">
                {t('projects.title')}
            </h2>
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-[520px] mb-10">
                {t('projects.sub')}
            </p>

            <ProjectGrid projects={portfolio.slice(0, INITIAL_COUNT)} />

            {portfolio.length > INITIAL_COUNT && (
                <div className="flex justify-center mt-10">
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 rounded-full border border-subtle px-6 py-2.5 text-sm font-semibold text-fg hover:border-strong hover:text-accent transition-[color,border-color,transform] ease-out active:scale-[0.97]"
                    >
                        {t('projects.viewAll')} ({portfolio.length})
                        <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                    </Link>
                </div>
            )}
        </section>
    );
};

export default Portfolio;
