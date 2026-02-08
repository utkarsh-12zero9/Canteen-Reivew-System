import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { College } from '@/models';
import Header from '@/components/shared/Header';
import CollegeForm from '@/components/admin/CollegeForm';

export const metadata = {
    title: 'Manage Colleges | Campus Canteens',
};

async function getColleges() {
    await connectDB();
    const colleges = await College.find({}).sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(colleges));
}

export default async function CollegesPage() {
    await requireAdmin();
    const colleges = await getColleges();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Colleges</h1>

                    {/* Add New College Form */}
                    <CollegeForm />

                    {/* Colleges List */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-900">Registered Colleges</h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-100">
                                    <tr>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Domain</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Created At</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {colleges.map((college: any) => (
                                        <tr key={college._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 font-medium text-gray-900">{college.name}</td>
                                            <td className="p-4 font-mono text-gray-500">{college.domain}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${college.isActive
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {college.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-400">
                                                {new Date(college.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
