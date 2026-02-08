'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TextArea } from '@/components/shared/FormInputs';
import Button from '@/components/shared/Button';

interface ReplyFormProps {
    reviewId: string;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function ReplyForm({ reviewId, onSuccess, onCancel }: ReplyFormProps) {
    const router = useRouter();
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await fetch('/api/canteen/replies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reviewId, text }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to post reply');
            }

            setText('');
            onSuccess();
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Write a Reply</h4>

            {error && (
                <div className="mb-3 text-red-600 text-sm bg-red-50 p-2 rounded">
                    {error}
                </div>
            )}

            <TextArea
                name="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Thank the student for their feedback..."
                className="mb-3"
                rows={3}
                required
            />

            <div className="flex justify-end gap-3">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onCancel}
                    disabled={isLoading}
                    size="sm"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    isLoading={isLoading}
                    disabled={text.length < 5}
                    size="sm"
                >
                    Post Reply
                </Button>
            </div>
        </form>
    );
}
