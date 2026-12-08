import React, { useState } from 'react';

import portfolio from "../data/portfolio";
import PortfolioItem from "./PortfolioItem";
import { useLang } from '../context/useLang';

// Avvale + the 5 most recent projects; the rest open on demand.
const INITIAL_COUNT = 6;

const Portfolio: React.FC = () => {
    const { t } = useLang();
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? portfolio : portfolio.slice(0, INITIAL_COUNT);

    const toggle = () => {
        // Collapsing from far down would leave the reader below the section.
        if (showAll) document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setShowAll(!showAll);
    };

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

            <div id="projects-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {visible.map((project, index) => (
                    <PortfolioItem
                        key={`portfolio-${project.id}`}
                        imgUrl={project.imgUrl}
                        imgDarkUrl={project.imgDarkUrl}
                        imgContain={project.imgContain}
                        title={project.title}
                        description={t(`portfolio.projects.${project.id}.description`)}
                        stack={project.stack}
                        link={project.link}
                        source={project.source}
                        caseStudy={project.caseStudy}
                        animDelay={(index % 2) * 80}
                    />
                ))}
            </div>

            {portfolio.length > INITIAL_COUNT && (
                <div className="flex justify-center mt-10">
                    <button
                        type="button"
                        onClick={toggle}
                        aria-expanded={showAll}
                        aria-controls="projects-grid"
                        className="inline-flex items-center gap-2 rounded-full border border-subtle px-6 py-2.5 text-sm font-semibold text-fg hover:border-strong hover:text-accent transition-[color,border-color,transform] ease-out active:scale-[0.97]"
                    >
                        {showAll ? t('projects.showLess') : `${t('projects.showAll')} (${portfolio.length})`}
                    </button>
                </div>
            )}
        </section>
    );
};

export default Portfolio;
