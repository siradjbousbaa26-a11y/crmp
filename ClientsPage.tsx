import React from 'react';
import { ClientList } from '../components/clients/ClientList';

export const ClientsPage: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <ClientList />
    </div>
  );
};

