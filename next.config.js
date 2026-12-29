/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'ptera-s3-nextlevel-foodies-bucket.s3.ap-southeast-2.amazonaws.com',
                port: '',
                pathname: '/**',
            }
        ]
    }
}

module.exports = nextConfig
