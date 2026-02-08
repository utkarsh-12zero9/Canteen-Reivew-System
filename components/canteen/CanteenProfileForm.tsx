'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input, TextArea } from '@/components/shared/FormInputs';
import Button from '@/components/shared/Button';

interface CanteenProfileFormProps {
    initialData: {
        name: string;
        phone: string;
        openTimings: string;
        description?: string;
    };
}

export default function CanteenProfileForm({ initialData }: CanteenProfileFormProps) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: initialData.name,
        phone: initialData.phone,
        openTimings: initialData.openTimings,
        description: initialData.description || '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setSuccess('');

        try {
            const res = await fetch('/api/canteen/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to update profile');
            }

            setSuccess('Profile updated successfully!');
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Canteen Information</h3>
                {success && (
                    <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-lg">
                        {success}
                    </div>
                )}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                        {error}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Canteen Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                />
            </div>

            <Input
                label="Opening Timings"
                name="openTimings"
                value={formData.openTimings}
                onChange={handleChange}
                required
                placeholder="e.g. 8:00 AM - 9:00 PM"
            />

            <TextArea
                label="Description / About"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Tell students about your canteen..."
            />

            <div className="flex justify-end pt-4 border-t border-gray-100">
                <Button type="submit" isLoading={isLoading}>
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
