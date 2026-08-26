import React from 'react';
import { TaskKanban } from '../components/tasks/TaskKanban';

export const TasksPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <TaskKanban />
    </div>
  );
};

