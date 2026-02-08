'use client';

import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/shared/Card';
import Loading from '@/components/shared/Loading';
import { formatCurrency } from '@/lib/utils';

interface CanteenDetails {
    _id: string;
    name: string;
    phone: string;
    openTimings: string;
    description?: string;
}

interface Item {
    _id: string;
    name: string;
    description?: string;
    price: number;
    images: string[];
    isAvailable: boolean;
    category: string;
    reviewCount: number;
    averageRating: number;
}

export default function CanteenDetailsPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const params = useParams();
    const canteenId = params?.id as string;

    const [canteen, setCanteen] = useState<CanteenDetails | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Beverages', 'Desserts', 'Other'];

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin');
        } else if (status === 'authenticated') {
            if (session?.user?.role !== 'student') {
                router.push('/unauthorized');
            } else {
                fetchCanteenDetails();
            }
        }
    }, [status, session, router]);

    const fetchCanteenDetails = async () => {
        try {
            const response = await fetch(`/api/student/canteens/${canteenId}`);
            if (response.ok) {
                const data = await response.json();
                setCanteen(data.canteen);
                setItems(data.items);
            }
        } catch (error) {
            console.error('Failed to fetch canteen details:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredItems = selectedCategory === 'All'
        ? items
        : items.filter((item) => item.category === selectedCategory);

    if (status === 'loading' || loading) {
        return <Loading />;
    }

    if (!canteen) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Card>
                    <CardContent>
                        <p className="text-gray-600">Canteen not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Back Button */}
                <Link
                    href="/canteens"
                    className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
                >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Canteens
                </Link>

                {/* Canteen Header */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="text-2xl">{canteen.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {canteen.description && (
                                <p className="text-gray-600 md:col-span-2">{canteen.description}</p>
                            )}
                            <div className="flex items-center gap-2 text-gray-700">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{canteen.openTimings}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>{canteen.phone}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Category Filter */}
                <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Items */}
                {filteredItems.length === 0 ? (
                    <Card>
                        <CardContent>
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🍽️</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    No items available
                                </h3>
                                <p className="text-gray-600">
                                    {selectedCategory !== 'All'
                                        ? 'No items in this category'
                                        : 'This canteen hasn\'t added any menu items yet'}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredItems.map((item) => (
                            <Link key={item._id} href={`/items/${item._id}`}>
                                <Card hover className="h-full">
                                    {item.images[0] && (
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="w-full h-48 object-cover rounded-t-lg"
                                        />
                                    )}
                                    <CardContent className="mt-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                                            {!item.isAvailable && (
                                                <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded">
                                                    Unavailable
                                                </span>
                                            )}
                                        </div>
                                        {item.description && (
                                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                                {item.description}
                                            </p>
                                        )}
                                        <div className="flex justify-between items-center">
                                            <span className="text-xl font-bold text-blue-600">
                                                {formatCurrency(item.price)}
                                            </span>
                                            {item.reviewCount > 0 && (
                                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                                    <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                    </svg>
                                                    <span>{item.averageRating.toFixed(1)}</span>
                                                    <span className="text-gray-400">({item.reviewCount})</span>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
