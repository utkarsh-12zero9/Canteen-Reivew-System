import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Pizza, Clock, Star, Check } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-blue-50/50 to-white pointer-events-none" />
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-indigo-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-8 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Live on 5+ Campuses
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            Campus Dining, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Reimagined.</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                            Skip the long queues, discover trending food spots, and order your favorite meals directly from your phone.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                href="/auth/signup"
                                className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-1 active:scale-95"
                            >
                                Get Started Free
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                            <Link
                                href="#how-it-works"
                                className="inline-flex justify-center items-center px-8 py-4 text-base font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300 transition-all"
                            >
                                How it Works
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="pt-8 flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                                    </div>
                                ))}
                            </div>
                            <p>Trusted by <span className="font-bold text-gray-900">2,000+</span> students</p>
                        </div>
                    </div>

                    {/* Visual Content */}
                    <div className="relative lg:h-[600px] w-full flex items-center justify-center">
                        <div className="relative w-full max-w-md aspect-[4/5] bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-gray-900 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500 ease-out">
                            {/* Mockup Screen Content */}
                            <div className="absolute inset-0 bg-white overflow-hidden">
                                <div className="h-full w-full bg-gray-50 flex flex-col">
                                    {/* Mock Header */}
                                    <div className="h-24 bg-blue-600 p-6 flex flex-col justify-end">
                                        <div className="h-4 w-24 bg-blue-400 rounded-full mb-2"></div>
                                        <div className="h-6 w-32 bg-white/20 rounded-full"></div>
                                    </div>
                                    {/* Mock Body */}
                                    <div className="p-6 space-y-4">
                                        {[1, 2, 3].map((i) => (
                                            <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
                                                <div className="w-16 h-16 bg-gray-100 rounded-lg"></div>
                                                <div className="flex-1 space-y-2">
                                                    <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                                                    <div className="h-3 w-1/2 bg-gray-100 rounded"></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Mock FAB */}
                                    <div className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full shadow-lg flex items-center justify-center text-white text-2xl">
                                        +
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <div className="absolute top-20 -right-4 bg-white p-4 rounded-xl shadow-xl animate-bounce-slow">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-xl">
                                    <Pizza className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Order Placed!</p>
                                    <p className="text-xs text-green-600">Arriving in 15m</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-32 -left-8 bg-white p-4 rounded-xl shadow-xl animate-bounce-slower">
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-sm font-bold text-gray-900">Top Rated!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
