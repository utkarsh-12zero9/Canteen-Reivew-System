import { requireCanteen } from '@/lib/auth/middleware';
import Header from '@/components/shared/Header';
import ItemForm from '@/components/canteen/ItemForm';

export const metadata = {
    title: 'Add New Item | Campus Canteens',
};

export default async function NewItemPage() {
    await requireCanteen();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Item</h1>
                    <ItemForm />
                </div>
            </main>
        </div>
    );
}
