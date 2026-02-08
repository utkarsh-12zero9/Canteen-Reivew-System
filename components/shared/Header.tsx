'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UtensilsCrossed } from 'lucide-react';
import Image from 'next/image';

export default function Header() {
    const pathname = usePathname();
    const { data: session, status } = useSession();

    const isActive = (path: string) => pathname === path;

    if (status === 'loading') return null;

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">


                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
                            <Image
                                src="/logo.png"
                                alt="Campus Canteens Logo"
                                width={32}
                                height={32}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <span className="font-bold text-xl text-gray-900">Campus Canteens</span>
                    </Link>

                    {/* Navigation */}
                    {session?.user && (
                        <nav className="hidden md:flex items-center gap-6">
                            {session.user.role === 'student' && (
                                <>
                                    <Link
                                        href="/dashboard"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/dashboard')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/canteens"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/canteens')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Canteens
                                    </Link>
                                    <Link
                                        href="/profile"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/profile')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        href="/notifications"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/notifications')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Notifications
                                    </Link>
                                </>
                            )}

                            {session.user.role === 'canteen' && session.user.isApproved && (
                                <>
                                    <Link
                                        href="/canteen-dashboard"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/canteen-dashboard')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/manage-items"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/manage-items')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Menu Items
                                    </Link>
                                    <Link
                                        href="/reviews-inbox"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/reviews-inbox')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Reviews
                                    </Link>
                                    <Link
                                        href="/profile-settings"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/profile-settings')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Settings
                                    </Link>
                                </>
                            )}

                            {session.user.role === 'admin' && (
                                <>
                                    <Link
                                        href="/admin-dashboard"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/admin-dashboard')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/colleges"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/colleges')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Colleges
                                    </Link>
                                    <Link
                                        href="/canteen-approvals"
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActive('/canteen-approvals')
                                                ? 'text-blue-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        Approvals
                                    </Link>
                                </>
                            )}
                        </nav>
                    )}

                    {/* User Menu */}
                    <div className="flex items-center gap-4">
                        {session?.user ? (
                            <div className="flex items-center gap-3">
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-medium text-gray-900">{session.user.name}</p>
                                    <p className="text-xs text-gray-500">{session.user.collegeName}</p>
                                </div>
                                <button
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/auth/signin"
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
