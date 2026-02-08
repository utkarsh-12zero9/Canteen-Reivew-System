'use client';

import { Clock } from 'lucide-react';

export default function PendingApprovalPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-50 to-orange-50 p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Clock className="w-10 h-10 text-yellow-600" />
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-3">
                    Approval Pending
                </h1>

                <p className="text-gray-600 mb-6">
                    Your canteen/cafe account is currently pending admin approval.
                    You'll be able to access the platform once an administrator reviews and approves your account.
                </p>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800 font-medium mb-1">
                        What happens next?
                    </p>
                    <ul className="text-xs text-blue-700 text-left space-y-1">
                        <li>• An admin will review your registration</li>
                        <li>• You'll receive an email once approved</li>
                        <li>• This usually takes 1-2 business days</li>
                    </ul>
                </div>

                <div className="mt-6">
                    <a
                        href="/auth/signin"
                        className="text-sm text-blue-600 hover:text-blue-700 underline"
                    >
                        Return to sign in
                    </a>
                </div>
            </div>
        </div>
    );
}
