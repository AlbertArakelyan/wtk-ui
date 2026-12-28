// @ts-check
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import starlightBlog from 'starlight-blog'

// Dark is the kit's default, so first-time visitors start with it instead of "Auto".
const defaultToDark = `try {
  if (localStorage.getItem('starlight-theme') === null) localStorage.setItem('starlight-theme', 'dark')
} catch {}`

// https://astro.build/config
export default defineConfig({
  site: 'https://wtk.albertarakelyan.com',
  integrations: [
    starlight({
      title: 'WTK UI',
      logo: { src: './src/assets/logo.svg', alt: '' },
      description: 'A GTK-inspired UI kit you copy into your project instead of installing.',
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/700.css',
        './src/styles/docs.css'
      ],
      head: [{ tag: 'script', content: defaultToDark }],
      plugins: [starlightBlog({ title: 'Blog' })],
      sidebar: [
        {
          label: 'Guide',
          items: [
            { label: 'Introduction', slug: 'docs' },
            { label: 'Setup', slug: 'docs/setup' },
            { label: 'Colors', link: '/colors/' }
          ]
        },
        {
          label: 'Components',
          items: [{ autogenerate: { directory: 'docs/components' } }]
        }
      ]
    }),
    react()
  ],
  vite: { plugins: [tailwindcss()] }
})
