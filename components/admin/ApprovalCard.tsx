'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/shared/Button';
import { formatRelativeTime } from '@/lib/utils';

interface ApprovalCardProps {
    canteen: {
        _id: string;
        name: string;
        email: string;
        phone?: string;
        collegeId: {
            name: string;
        };
        createdAt: string;
    };
}

export default function ApprovalCard({ canteen }: ApprovalCardProps) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleAction = async (action: 'approve' | 'reject') => {
        if (!confirm(`Are you sure you want to ${action} ${canteen.name}?`)) return;

        setIsLoading(true);
        try {
            const res = await fetch(`/api/admin/approvals/${canteen._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action }),
            });

            if (!res.ok) throw new Error('Failed to update status');

            router.refresh();
        } catch (error) {
            console.error('Approval action error:', error);
            alert('Failed to process request');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{canteen.name}</h3>
                    <span className="text-xs text-gray-400 font-mono">
                        {formatRelativeTime(new Date(canteen.createdAt))}
                    </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                    <p>📧 {canteen.email}</p>
                    {canteen.phone && <p>📱 {canteen.phone}</p>}
                    <p>🎓 {canteen.collegeId?.name || 'Unknown College'}</p>
                </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
                <Button
                    variant="ghost"
                    className="flex-1 md:flex-none text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleAction('reject')}
                    disabled={isLoading}
                >
                    Reject
                </Button>
                <Button
                    className="flex-1 md:flex-none bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => handleAction('approve')}
                    isLoading={isLoading}
                >
                    Approve
                </Button>
            </div>
        </div>
    );
}
