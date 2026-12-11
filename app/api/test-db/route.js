import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const [posts] = await pool.execute(
      'SELECT id, title, published FROM blog_posts ORDER BY created_at DESC'
    )
    return NextResponse.json({ 
      success: true, 
      count: posts.length,
      posts 
    })
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message,
      code: error.code
    })
  }
}
