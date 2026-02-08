import LandingHeader from '@/components/landing/LandingHeader';
import HeroSection from '@/components/landing/HeroSection';
import ProblemSolution from '@/components/landing/ProblemSolution';
import LandingFooter from '@/components/landing/LandingFooter';
import { Search, CreditCard, ShoppingBag } from 'lucide-react';

export const metadata = {
    title: 'Campus Canteens - Smart Dining for Universities',
    description: 'Order ahead, skip the queue, and discover the best food on your campus.',
};

const works = [
    {
        step: "1",
        title: "Find Your Canteen",
        desc: "Browse menus from all your campus food spots in one place.",
        icon: <Search className="w-10 h-10 text-emerald-600" />
    },
    {
        step: "2",
        title: "Order & Pay",
        desc: "Customize your meal and pay securely online.",
        icon: <CreditCard className="w-10 h-10 text-emerald-600" />
    },
    {
        step: "3",
        title: "Pick Up & Enjoy",
        desc: "Skip the line and pick up your food when it's ready.",
        icon: <ShoppingBag className="w-10 h-10 text-emerald-600" />
    }
]

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <LandingHeader />
            <main>
                <HeroSection />
                <ProblemSolution />

                {/* How it Works Section */}
                <section id="how-it-works" className="py-24 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
                            <p className="text-gray-600 mt-4">Three simple steps to your next meal.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            {works.map((item, idx) => (
                                <div key={idx} className="relative p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                                        {item.step}
                                    </div>
                                    <div className="text-4xl mb-4 flex justify-center">{item.icon}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </div>
    );
}
