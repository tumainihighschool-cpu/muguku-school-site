import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get('slug')
    const limit = parseInt(searchParams.get('limit') || '10')

    if (slug) {
      // Get single post by slug
      const [posts] = await pool.execute(
        'SELECT * FROM blog_posts WHERE slug = ? AND published = TRUE',
        [slug]
      )

      if (posts.length === 0) {
        return NextResponse.json(
          { error: 'Post not found' },
          { status: 404 }
        )
      }

      return NextResponse.json(
        { success: true, data: posts[0] },
        { status: 200 }
      )
    } else {
      // Get all published posts
      const [posts] = await pool.execute(
        'SELECT * FROM blog_posts WHERE published = TRUE ORDER BY created_at DESC LIMIT ?',
        [limit]
      )

      return NextResponse.json(
        { success: true, data: posts },
        { status: 200 }
      )
    }
  } catch (error) {
    console.error('Get blog posts error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}