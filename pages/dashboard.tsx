import React from 'react';
import Navbar from '@/components/Navbar';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import Link from 'next/link';

export default function Dashboard() {
  const { isAuthenticated, user } = useSelector((s: RootState) => s.auth);

  if (!isAuthenticated) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-700">Welcome, {user?.firstName || user?.username}!</p>
          <div className="mt-4">
            <Link href="/blog" className="text-blue-600">Go to Blog →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}


