import { defineConfig } from 'astro/config';

export default defineConfig({
    site: 'https://books-by-autumn.li',
    vite: {
        server: {
            allowedHosts: ["localhost", "minibox"],
        },
    },    
});
