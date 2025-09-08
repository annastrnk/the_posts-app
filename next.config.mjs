/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns:[{hostname:'res.cloudinary.com'}],
        qualities: [50, 75, 100], 
    }
};

export default nextConfig;
