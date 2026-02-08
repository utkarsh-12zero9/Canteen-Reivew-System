import { redirect } from 'next/navigation';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item } from '@/models';
import Header from '@/components/shared/Header';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/shared/Button';

export const metadata = {
    title: 'Manage Menu Items | Campus Canteens',
};

async function getItems(userId: string) {
    await connectDB();
    const canteenProfile = await CanteenProfile.findOne({ userId });

    if (!canteenProfile) return [];

    const items = await Item.find({ canteenId: canteenProfile._id })
        .sort({ createdAt: -1 })
        .lean();

    return JSON.parse(JSON.stringify(items));
}

export default async function ManageItemsPage() {
    const user = await requireCanteen();
    const items = await getItems(user.id);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-5xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Menu Items</h1>
                        <Link href="/manage-items/new">
                            <Button>+ Add New Item</Button>
                        </Link>
                    </div>

                    {items.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-medium text-gray-900">No items yet</h3>
                            <p className="text-gray-500 mb-6">Add your first menu item to start selling!</p>
                            <Link href="/manage-items/new">
                                <Button>Add Item</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-600">
                                    <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-100">
                                        <tr>
                                            <th className="p-4">Image</th>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Category</th>
                                            <th className="p-4">Price</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {items.map((item: any) => (
                                            <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="p-4">
                                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                                        {item.images && item.images[0] ? (
                                                            <Image
                                                                src={item.images[0]}
                                                                alt={item.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                                                                📷
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-4 font-medium text-gray-900">{item.name}</td>
                                                <td className="p-4 text-gray-500">{item.category}</td>
                                                <td className="p-4 text-gray-900 font-medium">₹{item.price}</td>
                                                <td className="p-4">
                                                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${item.isAvailable
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-red-100 text-red-800'
                                                        }`}>
                                                        {item.isAvailable ? 'Available' : 'Unavailable'}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <Link
                                                        href={`/manage-items/${item._id}/edit`}
                                                        className="text-blue-600 hover:text-blue-800 font-medium"
                                                    >
                                                        Edit
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
