import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload image to Cloudinary
 * @param file - Base64 encoded image or file buffer
 * @param folder - Cloudinary folder name
 * @returns Cloudinary upload result with secure_url
 */
export async function uploadImage(file: string, folder: string = 'campus-canteens') {
    try {
        const result = await cloudinary.uploader.upload(file, {
            folder,
            resource_type: 'auto',
            transformation: [
                { quality: 'auto', fetch_format: 'auto' },
            ],
        });

        return {
            success: true,
            url: result.secure_url,
            publicId: result.public_id,
        };
    } catch (error: any) {
        console.error('Cloudinary upload error:', error);
        return {
            success: false,
            error: error.message,
        };
    }
}

/**
 * Upload multiple images to Cloudinary
 */
export async function uploadMultipleImages(files: string[], folder: string = 'campus-canteens') {
    try {
        const uploadPromises = files.map((file) => uploadImage(file, folder));
        const results = await Promise.all(uploadPromises);

        const successfulUploads = results.filter((r) => r.success);
        const urls = successfulUploads.map((r) => r.url || '');

        return {
            success: true,
            urls,
            count: successfulUploads.length,
        };
    } catch (error: any) {
        console.error('Multiple upload error:', error);
        return {
            success: false,
            error: error.message,
        };
    }
}

/**
 * Delete image from Cloudinary
 */
export async function deleteImage(publicId: string) {
    try {
        await cloudinary.uploader.destroy(publicId);
        return { success: true };
    } catch (error: any) {
        console.error('Cloudinary delete error:', error);
        return {
            success: false,
            error: error.message,
        };
    }
}

export default cloudinary;
