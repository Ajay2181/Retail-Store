import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images:{
        remotePatterns:[
            {
                protocol:'https',
                hostname:'ksbkussosuhsvfxogbgz.supabase.co',

            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
  reactCompiler: true,
};

export default nextConfig;
