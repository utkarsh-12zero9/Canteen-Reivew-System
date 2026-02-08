'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/shared/Card';
import Loading from '@/components/shared/Loading';
import { Store, Star, Clock, Utensils, User, Bell } from 'lucide-react';

interface DashboardStats {
    totalCanteens: number;
    totalReviews: number;
    recentReviews: number;
}

export default function StudentDashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats>({
        totalCanteens: 0,
        totalReviews: 0,
        recentReviews: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin');
        } else if (status === 'authenticated') {
            if (session?.user?.role !== 'student') {
                router.push('/unauthorized');
            } else {
                // Fetch dashboard stats
                fetchStats();
            }
        }
    }, [status, session, router]);

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/student/dashboard');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (status === 'loading' || loading) {
        return <Loading />;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome back, {session?.user?.name}!
                    </h1>
                    <p className="text-gray-600 mt-1">{session?.user?.collegeName}</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Total Canteens</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-1">
                                        {stats.totalCanteens}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <Store className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Your Reviews</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-1">
                                        {stats.totalReviews}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <Star className="w-6 h-6 text-green-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">Recent Activity</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-1">
                                        {stats.recentReviews}
                                    </p>
                                </div>
                                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                    <Clock className="w-6 h-6 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Link
                                href="/canteens"
                                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
                            >
                                <div className="flex justify-center mb-2">
                                    <Utensils className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
                                </div>
                                <div className="font-medium text-gray-900">Browse Canteens</div>
                            </Link>
                            <Link
                                href="/profile"
                                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
                            >
                                <div className="flex justify-center mb-2">
                                    <User className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
                                </div>
                                <div className="font-medium text-gray-900">My Profile</div>
                            </Link>
                            <Link
                                href="/notifications"
                                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
                            >
                                <div className="flex justify-center mb-2">
                                    <Bell className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
                                </div>
                                <div className="font-medium text-gray-900">Notifications</div>
                            </Link>
                            <Link
                                href="/profile#reviews"
                                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center group"
                            >
                                <div className="flex justify-center mb-2">
                                    <Star className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors" />
                                </div>
                                <div className="font-medium text-gray-900">My Reviews</div>
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Getting Started Guide (for new users) */}
                {stats.totalReviews === 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Getting Started</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <p className="text-gray-600">
                                    Welcome to Campus Canteens! Here's how to get started:
                                </p>
                                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                                    <li>Browse available canteens on your campus</li>
                                    <li>Explore menu items and see what others are saying</li>
                                    <li>Try items and share your experience with photos</li>
                                    <li>Help your fellow students make better food choices!</li>
                                </ol>
                                <Link
                                    href="/canteens"
                                    className="inline-block mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Explore Canteens →
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
