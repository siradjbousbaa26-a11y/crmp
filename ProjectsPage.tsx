import React from 'react';
import { ProjectList } from '../components/projects/ProjectList';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <ProjectList />
    </div>
  );
};

