import { Clock, Salad, Star } from 'lucide-react';

export default function ProblemSolution() {
    return (
        <section className="py-24 bg-white" id="features">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Why Campus Canteens?</h2>
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        Campus dining shouldn't be a hassle.
                    </h2>
                    <p className="text-xl text-gray-600">
                        We fixed the broken parts of eating on campus so you can focus on what matters—your studies (and your food).
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Feature 1 */}
                    <div className="group relative bg-gray-50 rounded-3xl p-8 hover:bg-blue-50 transition-colors duration-300">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                            <Clock className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Skip the Queue</h3>
                        <p className="text-gray-600 leading-relaxed">
                            No more standing in 20-minute lines during lunch break. Pre-order your meal and pick it up when it's ready.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="group relative bg-gray-50 rounded-3xl p-8 hover:bg-green-50 transition-colors duration-300">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                            <Salad className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Discover Food</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Find new canteens, browse detailed menus with photos, and know exactly what's available before you walk out the door.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="group relative bg-gray-50 rounded-3xl p-8 hover:bg-purple-50 transition-colors duration-300">
                        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                            <Star className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">Authentic Reviews</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Read honest reviews from other students. Rate your meals and help the community find the best bites on campus.
                        </p>
                    </div>
                </div>

                <div className="mt-24 p-8 md:p-12 bg-gray-900 rounded-[2.5rem] relative overflow-hidden text-center md:text-left">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/30 to-transparent"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-4">Ready to upgrade your lunch break?</h3>
                            <p className="text-gray-400 max-w-md">Join thousands of students and canteen owners on the platform today.</p>
                        </div>
                        {/* This button should have no href if just visual, but usually it links to CTA */}
                        <a href="/auth/signup" className="px-8 py-4 bg-white text-gray-900 font-bold rounded-full hover:bg-blue-50 transition-colors shadow-lg">
                            Get Started Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
