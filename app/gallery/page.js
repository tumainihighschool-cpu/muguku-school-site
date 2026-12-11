export const dynamic = 'force-dynamic'

import GalleryClient from '@/components/GalleryClient'
import pool from '@/lib/db'

export const metadata = {
  title: 'Gallery | Muguku Tumaini Senior School',
  description: 'A visual journey through excellence, faith, and community at Muguku Tumaini Senior School.',
}

async function getImages() {
  try {
    const [images] = await pool.execute('SELECT * FROM gallery_images ORDER BY sort_order ASC, created_at DESC')
    return images
  } catch (error) {
    console.error('Error fetching gallery:', error)
    return []
  }
}

export default async function GalleryPage() {
  const images = await getImages()
  return <GalleryClient images={images} />
}