import { v2 as cloudinary } from "cloudinary";

import { config } from 'dotenv';

config();

// Only configure cloudinary if credentials are provided
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });
} else {
    console.log("Cloudinary credentials not found. Image upload functionality will be disabled.");
}

export default cloudinary;