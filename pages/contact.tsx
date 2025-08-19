import React from 'react';
import Navbar from '@/components/Navbar';

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12">
        <h1 className="text-3xl font-bold mb-4">Contact</h1>
        <p className="text-gray-700">For inquiries, please email example@example.com.</p>
      </div>
    </div>
  );
}


