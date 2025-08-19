import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { loginRequest } from '@/store/slices/authSlice';
import { RootState } from '@/store';
import { useRouter } from 'next/router';

export default function Login() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, isAuthenticated, error } = useSelector((s: RootState) => s.auth);
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');

  React.useEffect(() => {
    if (isAuthenticated) router.push('/dashboard');
  }, [isAuthenticated, router]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginRequest({ username, password }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12 max-w-md">
        <h1 className="text-3xl font-bold mb-6">Sign in</h1>
        <form onSubmit={onSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-md px-3 py-2" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">{loading ? 'Signing in...' : 'Sign in'}</Button>
        </form>
      </div>
    </div>
  );
}


