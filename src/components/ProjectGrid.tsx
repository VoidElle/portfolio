import React, { useMemo } from 'react';

import type { Project } from '../data/portfolio';
import PortfolioItem from './PortfolioItem';
import { useLang } from '../context/useLang';
import { getRepo, useGithubRepoStats } from '../hooks/useGithubRepoStats';

interface Props {
    projects: Project[];
    /** Most starred first, then most forked. Off keeps the given order. */
    sortByStars?: boolean;
}

const ProjectGrid: React.FC<Props> = ({ projects, sortByStars = false }) => {
    const { t } = useLang();
    const stats = useGithubRepoStats();
    // Array.sort is stable, so ties keep the data order.
    const sorted = useMemo(() => {
        if (!sortByStars) return projects;
        const of = (p: Project) => stats.get(getRepo(p) ?? '') ?? { stars: 0, forks: 0 };
        return [...projects].sort((a, b) => of(b).stars - of(a).stars || of(b).forks - of(a).forks);
    }, [projects, stats, sortByStars]);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sorted.map((project, index) => (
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
                    repoStats={stats.get(getRepo(project) ?? '')}
                    animDelay={(index % 2) * 80}
                />
            ))}
        </div>
    );
};

export default ProjectGrid;
