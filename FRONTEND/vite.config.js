import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',
        port: 3030,
        strictPort: true,
        proxy: {
            '/api': {
                target: 'http://192.168.1.222:3232',
                changeOrigin: true,
                rewrite: path => path.replace(/^\/api/, ''),
            },
            '/upload': {
                target: 'http://192.168.1.222:3232',
                changeOrigin: true,
            },
        },
    },
});
