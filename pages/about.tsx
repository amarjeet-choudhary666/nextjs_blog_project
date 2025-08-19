import React from 'react';
import Navbar from '@/components/Navbar';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12">
        <h1 className="text-3xl font-bold mb-4">About</h1>
        <p className="text-gray-700">This is a demo Next.js blog with Redux Toolkit and Redux-Saga.</p>
      </div>
    </div>
  );
}


