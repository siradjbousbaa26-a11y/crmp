import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { CurrencyCode, ThemeMode } from '../types';
import {
  Building,
  DollarSign,
  Bell,
  Trash2,
  RotateCcw,
  Save,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetToDemoData, clearAllData } = useCRM();

  const [businessName, setBusinessName] = useState(settings.businessName);
  const [businessEmail, setBusinessEmail] = useState(settings.businessEmail);
  const [businessPhone, setBusinessPhone] = useState(settings.businessPhone);
  const [businessAddress, setBusinessAddress] = useState(settings.businessAddress);
  const [businessTaxId, setBusinessTaxId] = useState(settings.businessTaxId || '');
  const [currency, setCurrency] = useState<CurrencyCode>(settings.currency);
  const [theme, setTheme] = useState<ThemeMode>(settings.theme);
  const [emailNotifications, setEmailNotifications] = useState(settings.emailNotifications);
  const [taskReminders, setTaskReminders] = useState(settings.taskReminders);
  const [invoiceAlerts, setInvoiceAlerts] = useState(settings.invoiceAlerts);

  // Dialogs
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      businessName,
      businessEmail,
      businessPhone,
      businessAddress,
      businessTaxId,
      currency,
      theme,
      emailNotifications,
      taskReminders,
      invoiceAlerts,
    });
  };

  return (
    <div className="space-y-6 max-w-4xl pb-16">
      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Business Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Building className="w-4 h-4" />
              </div>
              <div>
                <CardTitle>Business Profile & Branding</CardTitle>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Used on printed invoices and workspace communication
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company / Business Name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Apex Creative Studio"
              />

              <Input
                label="Business Email"
                type="email"
                value={businessEmail}
                onChange={(e) => setBusinessEmail(e.target.value)}
                placeholder="billing@apexcreative.io"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Business Phone"
                value={businessPhone}
                onChange={(e) => setBusinessPhone(e.target.value)}
                placeholder="+1 (555) 019-2834"
              />

              <Input
                label="Tax Identification / VAT Number"
                value={businessTaxId}
                onChange={(e) => setBusinessTaxId(e.target.value)}
                placeholder="US-987654321"
              />
            </div>

            <Input
              label="Official Registered Address"
              value={businessAddress}
              onChange={(e) => setBusinessAddress(e.target.value)}
              placeholder="742 Evergreen Terrace, Suite 400, San Francisco, CA"
            />
          </CardContent>
        </Card>

        {/* Currency & Appearance Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <CardTitle>Currency & Appearance</CardTitle>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Global currency formatting and UI theme preferences
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Default Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                leftIcon={<DollarSign className="w-4 h-4" />}
              >
                <option value="USD">USD ($) - US Dollar</option>
                <option value="EUR">EUR (€) - Euro</option>
                <option value="DZD">DZD (DA) - Algerian Dinar</option>
              </Select>

              <Select
                label="Interface Theme"
                value={theme}
                onChange={(e) => setTheme(e.target.value as ThemeMode)}
              >
                <option value="light">☀️ Light Theme</option>
                <option value="dark">🌙 Dark Theme</option>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <CardTitle>Notification Preferences</CardTitle>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Configure alerts and client task reminders
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Email Digest Notifications
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Receive weekly performance summaries and milestone alerts
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Task Deadline Reminders
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Highlighted notifications when a task is due in 24 hours
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={taskReminders}
                  onChange={(e) => setTaskReminders(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Overdue Invoice Alerts
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Automatic notification for invoices past payment terms
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={invoiceAlerts}
                  onChange={(e) => setInvoiceAlerts(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
              </label>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                size="md"
                leftIcon={<Save className="w-4 h-4" />}
              >
                Save All Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* Data Management & Danger Zone */}
      <Card className="border-rose-200/80 dark:border-rose-900/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
              <Trash2 className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-rose-600 dark:text-rose-400">
                Data Management
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage local storage database, demo records, or factory reset
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Restore Demo Data
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Repopulates realistic sample clients, projects, tasks, and invoices.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={() => setShowResetConfirm(true)}
            >
              Reload Demo Data
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40">
            <div>
              <p className="text-xs font-bold text-rose-700 dark:text-rose-300">
                Clear All Workspace Data
              </p>
              <p className="text-[11px] text-rose-600/80 dark:text-rose-400">
                Deletes all clients, projects, tasks, invoices and resets storage to empty.
              </p>
            </div>
            <Button
              type="button"
              variant="danger"
              size="sm"
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
              onClick={() => setShowClearConfirm(true)}
            >
              Clear All Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Clear Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={() => {
          clearAllData();
          setShowClearConfirm(false);
        }}
        title="Clear All Application Data?"
        message="This action will delete all clients, projects, tasks, and invoices from your browser storage. This cannot be undone."
        confirmText="Yes, Clear All Data"
        variant="danger"
      />

      {/* Reset to Demo Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        onConfirm={() => {
          resetToDemoData();
          setShowResetConfirm(false);
        }}
        title="Restore Default Demo Data?"
        message="This will replace current items with the initial sample data for clients, projects, tasks, and billing."
        confirmText="Restore Demo Data"
        variant="primary"
      />
    </div>
  );
};
