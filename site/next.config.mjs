import { join } from 'node:path'

/** @type {import('next').NextConfig} */
export default {
  output: 'export', // every page is ready-made HTML in out/, so any host can serve it
  trailingSlash: true,
  devIndicators: false,
  // The kit lives next to the site in this repository.
  turbopack: { root: join(import.meta.dirname, '..') },
}
