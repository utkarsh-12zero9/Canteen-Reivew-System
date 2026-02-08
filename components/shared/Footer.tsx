import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Campus Canteens</h3>
                        <p className="text-sm text-gray-600">
                            Discover and review campus canteens and cafes across universities.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link href="/canteens" className="text-sm text-gray-600 hover:text-gray-900">
                                    Browse Canteens
                                </Link>
                            </li>
                            <li>
                                <Link href="/profile" className="text-sm text-gray-600 hover:text-gray-900">
                                    My Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* For Canteens */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">For Canteens</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/auth/onboarding" className="text-sm text-gray-600 hover:text-gray-900">
                                    Register Your Canteen
                                </Link>
                            </li>
                            <li>
                                <Link href="/manage-items" className="text-sm text-gray-600 hover:text-gray-900">
                                    Manage Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/reviews-inbox" className="text-sm text-gray-600 hover:text-gray-900">
                                    View Reviews
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                    <p className="text-center text-sm text-gray-600">
                        © {currentYear} Campus Canteens. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
