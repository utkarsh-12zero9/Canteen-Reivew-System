'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function OnboardingPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin');
        }
    }, [status, router]);

    const handleRoleSelection = async (selectedRole: 'student' | 'canteen') => {
        try {
            setLoading(true);

            const response = await fetch('/api/auth/update-role', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: selectedRole }),
            });

            if (response.ok) {
                // Redirect based on role
                if (selectedRole === 'student') {
                    router.push('/dashboard');
                } else {
                    router.push('/pending-approval');
                }
            }
        } catch (error) {
            console.error('Error updating role:', error);
        } finally {
            setLoading(false);
        }
    };

    if (status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // If user already has a role assigned, skip onboarding
    if (session?.user?.role && session.user.role !== 'student') {
        router.push('/dashboard');
        return null;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-3">
                        Welcome, {session?.user?.name}!
                    </h1>
                    <p className="text-lg text-gray-600">
                        {session?.user?.collegeName || 'Your College'}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        {session?.user?.email}
                    </p>
                </div>

                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                        Choose Your Role
                    </h2>
                    <p className="text-gray-600">
                        Select how you want to use the platform
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Student Card */}
                    <button
                        onClick={() => handleRoleSelection('student')}
                        disabled={loading}
                        className="group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                I'm a Student
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Browse canteens, view menus, and write reviews
                            </p>
                            <div className="space-y-2 text-left">
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Discover campus canteens</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Review items with photos</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Get notifications on replies</span>
                                </div>
                            </div>
                        </div>
                    </button>

                    {/* Canteen Card */}
                    <button
                        onClick={() => handleRoleSelection('canteen')}
                        disabled={loading}
                        className="group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-transparent hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                I'm a Canteen/Cafe
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Manage your menu and engage with customers
                            </p>
                            <div className="space-y-2 text-left">
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Manage menu items</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Respond to reviews</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-green-500 mt-0.5">✓</span>
                                    <span className="text-sm text-gray-700">Track customer feedback</span>
                                </div>
                            </div>
                            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <p className="text-xs text-yellow-800">
                                    ⚠️ Requires admin approval
                                </p>
                            </div>
                        </div>
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500">
                        You can't change your role later. Choose carefully!
                    </p>
                </div>
            </div>
        </div>
    );
}
