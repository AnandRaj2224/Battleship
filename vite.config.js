import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Battleship/',  // Important! This tells Vite where to load assets from
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
