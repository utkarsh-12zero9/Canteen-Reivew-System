'use client';

import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-50 p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                    <ShieldAlert className="w-10 h-10 text-red-600" />
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-3">
                    Access Denied
                </h1>

                <p className="text-gray-600 mb-6">
                    You don't have permission to access this page.
                    This area is restricted to specific user roles only.
                </p>

                <div className="space-y-3">
                    <a
                        href="/dashboard"
                        className="block w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Go to Dashboard
                    </a>
                    <a
                        href="/auth/signin"
                        className="block text-sm text-gray-600 hover:text-gray-700"
                    >
                        Sign out and try different account
                    </a>
                </div>
            </div>
        </div>
    );
}
