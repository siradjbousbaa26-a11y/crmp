import React from 'react';
import { InvoiceList } from '../components/invoices/InvoiceList';

export const InvoicesPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <InvoiceList />
    </div>
  );
};

