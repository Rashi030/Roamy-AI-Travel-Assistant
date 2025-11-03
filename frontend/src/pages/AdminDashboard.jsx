import React from 'react';
import { Helmet } from 'react-helmet-async';
import AdminDashboardComponent from '../components/admin/AdminDashboard';

const AdminDashboard = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Roamy</title>
        <meta name="description" content="Admin dashboard for managing travel packages, users, and orders" />
      </Helmet>
      <AdminDashboardComponent />
    </>
  );
};

export default AdminDashboard;

