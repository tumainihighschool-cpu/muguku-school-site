import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required')
}

// Create slug from title
function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// GET - Fetch all blog posts (admin)
export async function GET(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
      jwt.verify(token.value, JWT_SECRET)
    } catch (error) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [limit, offset]
    )

    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM blog_posts'
    )

    return NextResponse.json(
      {
        success: true,
        data: posts,
        total: countResult[0].total,
        limit,
        offset
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get posts error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}

// POST - Create new blog post
export async function POST(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
      jwt.verify(token.value, JWT_SECRET)
    } catch (error) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const { title, excerpt, content, icon, image, published } = await request.json()

    if (!title || !excerpt || !content) {
      return NextResponse.json(
        { error: 'Title, excerpt, and content are required' },
        { status: 400 }
      )
    }

    const slug = createSlug(title)

    const [result] = await pool.execute(
      `INSERT INTO blog_posts (slug, title, excerpt, content, icon, image, published) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [slug, title, excerpt, content, icon || '📰', image || null, published || false]
    )

    return NextResponse.json(
      { 
        success: true, 
        message: 'Blog post created successfully', 
        id: result.insertId,
        slug: slug
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Create post error:', error)
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { error: 'A post with this title already exists' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    )
  }
}

// PATCH - Update blog post
export async function PATCH(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
      jwt.verify(token.value, JWT_SECRET)
    } catch (error) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const { id, title, excerpt, content, icon, image, published } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'Post ID is required' },
        { status: 400 }
      )
    }

    let updateFields = []
    let updateValues = []

    if (title) {
      updateFields.push('title = ?', 'slug = ?')
      updateValues.push(title, createSlug(title))
    }
    if (excerpt) {
      updateFields.push('excerpt = ?')
      updateValues.push(excerpt)
    }
    if (content) {
      updateFields.push('content = ?')
      updateValues.push(content)
    }
    if (icon) {
      updateFields.push('icon = ?')
      updateValues.push(icon)
    }
    if (image !== undefined) {
      updateFields.push('image = ?')
      updateValues.push(image)
    }
    if (published !== undefined) {
      updateFields.push('published = ?')
      updateValues.push(published)
    }

    updateValues.push(id)

    await pool.execute(
      `UPDATE blog_posts SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    )

    return NextResponse.json(
      { success: true, message: 'Post updated successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Update post error:', error)
    return NextResponse.json(
      { error: 'Failed to update post' },
      { status: 500 }
    )
  }
}

// DELETE - Delete blog post
export async function DELETE(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    try {
      jwt.verify(token.value, JWT_SECRET)
    } catch (error) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Post ID is required' },
        { status: 400 }
      )
    }

    await pool.execute('DELETE FROM blog_posts WHERE id = ?', [id])

    return NextResponse.json(
      { success: true, message: 'Post deleted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete post error:', error)
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    )
  }
}