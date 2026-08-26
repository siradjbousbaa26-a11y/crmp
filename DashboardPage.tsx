import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { StatCard } from '../components/dashboard/StatCard';
import { RevenueChart } from '../components/dashboard/RevenueChart';
import { ProjectsOverview } from '../components/dashboard/ProjectsOverview';
import { RecentClients } from '../components/dashboard/RecentClients';
import { RecentInvoices } from '../components/dashboard/RecentInvoices';
import { UpcomingTasks } from '../components/dashboard/UpcomingTasks';
import { QuickActions } from '../components/dashboard/QuickActions';
import { ClientModal } from '../components/clients/ClientModal';
import { ProjectModal } from '../components/projects/ProjectModal';
import { TaskModal } from '../components/tasks/TaskModal';
import { InvoiceModal } from '../components/invoices/InvoiceModal';
import { formatCurrency } from '../utils/formatters';
import {
  DollarSign,
  Users,
  FolderKanban,
  ReceiptText,
  CheckCircle2,
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    totalRevenue,
    totalClientsCount,
    activeClientsCount,
    totalProjectsCount,
    activeProjectsCount,
    pendingInvoicesCount,
    completedTasksCount,
    tasks,
    settings,
    setActiveTab,
  } = useCRM();

  // Modals for quick action buttons
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* 5 Main SaaS Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue, settings.currency)}
          change="+18.4%"
          isPositive={true}
          icon={DollarSign}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950/60"
          iconColor="text-emerald-600 dark:text-emerald-400"
          onClick={() => setActiveTab('invoices')}
        />

        <StatCard
          title="Total Clients"
          value={totalClientsCount}
          subtitle={`${activeClientsCount} active accounts`}
          icon={Users}
          iconBgColor="bg-indigo-50 dark:bg-indigo-950/60"
          iconColor="text-indigo-600 dark:text-indigo-400"
          onClick={() => setActiveTab('clients')}
        />

        <StatCard
          title="Active Projects"
          value={activeProjectsCount}
          subtitle={`${totalProjectsCount} total deliverables`}
          icon={FolderKanban}
          iconBgColor="bg-sky-50 dark:bg-sky-950/60"
          iconColor="text-sky-600 dark:text-sky-400"
          onClick={() => setActiveTab('projects')}
        />

        <StatCard
          title="Pending Invoices"
          value={pendingInvoicesCount}
          subtitle="Awaiting client payment"
          icon={ReceiptText}
          iconBgColor="bg-amber-50 dark:bg-amber-950/60"
          iconColor="text-amber-600 dark:text-amber-400"
          onClick={() => setActiveTab('invoices')}
        />

        <StatCard
          title="Completed Tasks"
          value={completedTasksCount}
          subtitle={`${tasks.length} total sprint tasks`}
          icon={CheckCircle2}
          iconBgColor="bg-violet-50 dark:bg-violet-950/60"
          iconColor="text-violet-600 dark:text-violet-400"
          onClick={() => setActiveTab('tasks')}
        />
      </div>

      {/* Quick Action Panel */}
      <div className="space-y-2">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-1">
          Quick Workflows
        </h4>
        <QuickActions
          onAddClient={() => setIsClientModalOpen(true)}
          onCreateProject={() => setIsProjectModalOpen(true)}
          onAddInvoice={() => setIsInvoiceModalOpen(true)}
          onAddTask={() => setIsTaskModalOpen(true)}
        />
      </div>

      {/* Main Charts & Deliverables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <ProjectsOverview />
        </div>
      </div>

      {/* Secondary Information 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <RecentClients />
        <RecentInvoices />
        <UpcomingTasks />
      </div>

      {/* Quick Action Modals */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
      />
      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
      />
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
      <InvoiceModal
        isOpen={isInvoiceModalOpen}
        onClose={() => setIsInvoiceModalOpen(false)}
      />
    </div>
  );
};
