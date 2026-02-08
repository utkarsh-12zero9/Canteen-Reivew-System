import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile } from '@/models';
import Header from '@/components/shared/Header';
import CanteenProfileForm from '@/components/canteen/CanteenProfileForm';

export const metadata = {
    title: 'Profile Settings | Campus Canteens',
};

async function getProfile(userId: string) {
    await connectDB();
    const profile = await CanteenProfile.findOne({ userId }).lean();
    return JSON.parse(JSON.stringify(profile));
}

export default async function ProfileSettingsPage() {
    const user = await requireCanteen();
    const profile = await getProfile(user.id);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Discovery Settings</h1>
                    <p className="text-gray-600 mb-6">
                        Manage how your canteen appears to students. Keep your timings and contact info up to date.
                    </p>

                    <CanteenProfileForm initialData={profile} />
                </div>
            </main>
        </div>
    );
}
