import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import connectDB from '@/lib/db/mongoose';
import { User, Review } from '@/models';
import Header from '@/components/shared/Header';
import ProfileEditForm from '@/components/student/ProfileEditForm';
// // import ItemCard from '@/components/student/ItemCard'; // We might need a different card or reuse parts
import { formatRelativeTime } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'Student Profile | Campus Canteens',
};

async function getProfileData(userId: string) {
    await connectDB();

    const user = await User.findById(userId).lean();

    // Get user's reviews with item details
    const reviews = await Review.find({ studentId: userId })
        .populate({
            path: 'itemId',
            select: 'name price images canteenId',
            populate: {
                path: 'canteenId',
                select: 'name',
            }
        })
        .sort({ createdAt: -1 })
        .lean() as any[];

    return { user: user as any, reviews };
}

export default async function ProfilePage() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'student') {
        redirect('/auth/signin');
    }

    const { user, reviews } = await getProfileData(session.user.id);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-5xl mx-auto space-y-8">

                    {/* Page Header */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                        <p className="text-gray-600 mt-1">Manage your account and view your reviews</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Left Column: Profile Info (Editable) */}
                        <div className="lg:col-span-1">
                            <ProfileEditForm user={{
                                name: user.name,
                                email: user.email,
                                phone: user.phone,
                                allowContact: user.allowContact,
                                image: user.image,
                            }} />
                        </div>

                        {/* Right Column: Reviews History */}
                        <div className="lg:col-span-2 space-y-6">
                            <h2 className="text-xl font-bold text-gray-900">My Reviews ({reviews.length})</h2>

                            {reviews.length === 0 ? (
                                <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-2xl">📝</span>
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900">No reviews yet</h3>
                                    <p className="text-gray-500 mb-6">Start exploring canteens and share your experiences!</p>
                                    <Link href="/canteens" className="text-blue-600 font-medium hover:underline">
                                        Browse Canteens &rarr;
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {reviews.map((review) => (
                                        <div key={review._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">
                                                        {review.itemId?.name || 'Unknown Item'}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        at <span className="text-blue-600">{review.itemId?.canteenId?.name || 'Unknown Canteen'}</span>
                                                    </p>
                                                </div>
                                                <span className="text-sm text-gray-400">
                                                    {formatRelativeTime(review.createdAt)}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-1 mb-3">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg
                                                        key={i}
                                                        className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                                        viewBox="0 0 20 20"
                                                    >
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>

                                            <p className="text-gray-700 mb-4">{review.text}</p>

                                            {review.images && review.images.length > 0 && (
                                                <div className="flex gap-2 overflow-x-auto pb-2">
                                                    {review.images.map((img: string, idx: number) => (
                                                        <div key={idx} className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200">
                                                            <Image
                                                                src={img}
                                                                alt={`Review image ${idx + 1}`}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end gap-3 text-sm">
                                                {/* Future: Add Edit/Delete buttons here */}
                                                <button className="text-gray-500 hover:text-red-600 transition-colors">
                                                    Delete Review
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
