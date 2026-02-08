'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input, TextArea, Select, Checkbox } from '@/components/shared/FormInputs';
import ImageUpload from '@/components/shared/ImageUpload';
import Button from '@/components/shared/Button';

interface ItemFormProps {
    initialData?: {
        _id?: string;
        name: string;
        description?: string;
        price: number;
        category: string;
        images: string[];
        isAvailable: boolean;
    };
    onSuccess?: () => void;
}

const CATEGORIES = [
    { value: 'Breakfast', label: 'Breakfast' },
    { value: 'Lunch', label: 'Lunch' },
    { value: 'Dinner', label: 'Dinner' },
    { value: 'Snacks', label: 'Snacks' },
    { value: 'Beverages', label: 'Beverages' },
    { value: 'Desserts', label: 'Desserts' },
    { value: 'Other', label: 'Other' },
];

export default function ItemForm({ initialData, onSuccess }: ItemFormProps) {
    const router = useRouter();
    const isEditMode = !!initialData?._id;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        description: initialData?.description || '',
        price: initialData?.price || 0,
        category: initialData?.category || 'Snacks',
        images: initialData?.images || [],
        isAvailable: initialData?.isAvailable ?? true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked :
                name === 'price' ? parseFloat(value) : value,
        }));
    };

    const handleImageChange = (urls: string[]) => {
        setFormData(prev => ({ ...prev, images: urls }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const url = isEditMode
                ? `/api/canteen/items/${initialData._id}`
                : '/api/canteen/items';

            const method = isEditMode ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to save item');
            }

            if (onSuccess) {
                onSuccess();
            } else {
                router.refresh();
                router.push('/manage-items');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {isEditMode ? 'Edit Item' : 'Add New Item'}
                </h3>
                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                        {error}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Item Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Price (₹)"
                    name="price"
                    type="number"
                    min="0"
                    step="1"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />
            </div>

            <Select
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={CATEGORIES}
                required
            />

            <TextArea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Item Images <span className="text-red-600">*</span>
                </label>
                <ImageUpload
                    currentImages={formData.images}
                    onUpload={handleImageChange}
                    maxImages={5}
                    required
                />
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <input
                    type="checkbox"
                    id="isAvailable"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="isAvailable" className="text-sm font-medium text-gray-700 cursor-pointer">
                    Available for Ordering
                </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => router.back()}
                    disabled={isLoading}
                >
                    Cancel
                </Button>
                <Button type="submit" isLoading={isLoading}>
                    {isEditMode ? 'Update Item' : 'Create Item'}
                </Button>
            </div>
        </form>
    );
}
