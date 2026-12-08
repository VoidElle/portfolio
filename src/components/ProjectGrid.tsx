import React from 'react';

import type { Project } from '../data/portfolio';
import PortfolioItem from './PortfolioItem';
import { useLang } from '../context/useLang';

const ProjectGrid: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const { t } = useLang();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects.map((project, index) => (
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
    );
};

export default ProjectGrid;
