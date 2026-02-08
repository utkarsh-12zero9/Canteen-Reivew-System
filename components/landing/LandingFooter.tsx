import { UtensilsCrossed, Twitter, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function LandingFooter() {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">


                        <div className="flex items-center gap-2 mb-4">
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
                        </div>
                        <p className="text-gray-500 max-w-sm">
                            Revolutionizing the campus dining experience. Order ahead, skip the line, and discover the best food on campus.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">For Students</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">For Canteens</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">For Colleges</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Campus Canteens. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {/* Social Icons Placeholder */}
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
                            <Twitter className="w-4 h-4" />
                        </div>
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
                            <Instagram className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
