const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  // Masalan /restoran: bitta domenda boshqa saytlar bilan birga ishlash uchun.
  basePath,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
