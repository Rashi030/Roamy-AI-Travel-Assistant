import React from 'react';
import { Helmet } from 'react-helmet-async';
import AdminDashboard from '../components/admin/AdminDashboard';

const Admin = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Roamy</title>
        <meta name="description" content="Admin dashboard for managing packages, users, and pricing" />
      </Helmet>
      <AdminDashboard />
    </>
  );
};

export default Admin;


