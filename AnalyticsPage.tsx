import React from 'react';
import { MonthlyRevenueChart } from '../components/charts/MonthlyRevenueChart';
import { ProjectStatusPieChart } from '../components/charts/ProjectStatusPieChart';
import { TopClientsChart } from '../components/charts/TopClientsChart';
import { TaskStatusChart } from '../components/charts/TaskStatusChart';
import { useCRM } from '../context/CRMContext';
import { formatCurrency } from '../utils/formatters';
import {
  TrendingUp,
  DollarSign,
  Award,
  CheckCircle2,
  FolderKanban,
} from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const {
    totalRevenue,
    totalInvoicedAmount,
    activeProjectsCount,
    completedTasksCount,
    settings,
    clients,
    projects,
  } = useCRM();

  const averageProjectValue =
    projects.length > 0
      ? projects.reduce((s, p) => s + p.budget, 0) / projects.length
      : 0;

  const collectionRate =
    totalInvoicedAmount > 0
      ? Math.round((totalRevenue / totalInvoicedAmount) * 100)
      : 100;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Analytical Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-indigo-600 text-white shadow-soft">
          <div className="flex items-center justify-between opacity-80">
            <span className="text-xs font-bold uppercase tracking-wider">
              Collection Efficiency
            </span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <p className="text-2xl font-extrabold mt-2">{collectionRate}%</p>
          <p className="text-[11px] opacity-80 mt-1">
            {formatCurrency(totalRevenue, settings.currency)} of {formatCurrency(totalInvoicedAmount, settings.currency)} collected
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">
              Avg Project Value
            </span>
            <FolderKanban className="w-4 h-4 text-sky-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {formatCurrency(averageProjectValue, settings.currency)}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Across {projects.length} deliverables</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">
              Active Client Roster
            </span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {clients.filter((c) => c.status === 'Active').length}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">From {clients.length} total relationships</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">
              Completed Tasks
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {completedTasksCount}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Sprint action items delivered</p>
        </div>
      </div>

      {/* Row 1: Monthly Revenue & Project Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyRevenueChart />
        <ProjectStatusPieChart />
      </div>

      {/* Row 2: Top Clients & Task Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopClientsChart />
        <TaskStatusChart />
      </div>
    </div>
  );
};

