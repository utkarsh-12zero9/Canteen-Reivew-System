'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Card, { CardHeader, CardTitle, CardContent, CardDescription } from '@/components/shared/Card';
import Loading from '@/components/shared/Loading';
import { Input } from '@/components/shared/FormInputs';
import { Clock, Phone, UtensilsCrossed, Utensils } from 'lucide-react';

interface Canteen {
    _id: string;
    name: string;
    phone: string;
    openTimings: string;
    description?: string;
    itemCount: number;
}

export default function CanteensPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [canteens, setCanteens] = useState<Canteen[]>([]);
    const [filteredCanteens, setFilteredCanteens] = useState<Canteen[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin');
        } else if (status === 'authenticated') {
            if (session?.user?.role !== 'student') {
                router.push('/unauthorized');
            } else {
                fetchCanteens();
            }
        }
    }, [status, session, router]);

    useEffect(() => {
        // Filter canteens based on search query
        if (searchQuery.trim() === '') {
            setFilteredCanteens(canteens);
        } else {
            const query = searchQuery.toLowerCase();
            setFilteredCanteens(
                canteens.filter((canteen) =>
                    canteen.name.toLowerCase().includes(query) ||
                    canteen.description?.toLowerCase().includes(query)
                )
            );
        }
    }, [searchQuery, canteens]);

    const fetchCanteens = async () => {
        try {
            const response = await fetch('/api/student/canteens');
            if (response.ok) {
                const data = await response.json();
                setCanteens(data);
                setFilteredCanteens(data);
            }
        } catch (error) {
            console.error('Failed to fetch canteens:', error);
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
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Campus Canteens
                    </h1>
                    <p className="text-gray-600">
                        Discover and review canteens at {session?.user?.collegeName}
                    </p>
                </div>

                {/* Search */}
                <div className="mb-6">
                    <Input
                        type="text"
                        placeholder="Search canteens..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="max-w-md"
                    />
                </div>

                {/* Canteens Grid */}
                {filteredCanteens.length === 0 ? (
                    <Card>
                        <CardContent>
                            <div className="text-center py-12">
                                <div className="flex justify-center mb-4">
                                    <Utensils className="w-16 h-16 text-gray-300" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {searchQuery ? 'No canteens found' : 'No canteens available'}
                                </h3>
                                <p className="text-gray-600">
                                    {searchQuery
                                        ? 'Try adjusting your search terms'
                                        : 'Check back later for new canteens on campus'}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCanteens.map((canteen) => (
                            <Link key={canteen._id} href={`/canteens/${canteen._id}`}>
                                <Card hover className="h-full">
                                    <CardHeader>
                                        <CardTitle>{canteen.name}</CardTitle>
                                        {canteen.description && (
                                            <CardDescription>{canteen.description}</CardDescription>
                                        )}
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Clock className="w-4 h-4" />
                                                <span>{canteen.openTimings}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Phone className="w-4 h-4" />
                                                <span>{canteen.phone}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <UtensilsCrossed className="w-4 h-4" />
                                                <span>{canteen.itemCount} items</span>
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-gray-200">
                                            <span className="text-sm font-medium text-blue-600">
                                                View Menu →
                                            </span>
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
