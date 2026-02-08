import { redirect, notFound } from 'next/navigation';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item } from '@/models';
import Header from '@/components/shared/Header';
import ItemForm from '@/components/canteen/ItemForm';

export const metadata = {
    title: 'Edit Item | Campus Canteens',
};

async function getItem(itemId: string, userId: string) {
    await connectDB();
    const canteenProfile = await CanteenProfile.findOne({ userId });

    if (!canteenProfile) return null;

    const item = await Item.findOne({ _id: itemId, canteenId: canteenProfile._id }).lean();

    if (!item) return null;

    return JSON.parse(JSON.stringify(item));
}

export default async function EditItemPage(
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    const user = await requireCanteen();
    const item = await getItem(params.id, user.id);

    if (!item) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Item</h1>
                    <ItemForm initialData={item} />
                </div>
            </main>
        </div>
    );
}
