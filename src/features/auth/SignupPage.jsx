import React from 'react';
import SignupForm from './SignupForm';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-md shadow-md w-[400px]">
        <h1 className="text-xl font-semibold mb-4 text-center">Signup</h1>
        <SignupForm />
      </div>
    </div>
  );
}
