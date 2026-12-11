import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'

function verifyAuth() {
  const cookieStore = cookies()
  const token = cookieStore.get('admin_token')?.value
  if (!token) return false
  try {
    jwt.verify(token, process.env.JWT_SECRET)
    return true
  } catch {
    return false
  }
}

export async function GET() {
  try {
    const [images] = await pool.execute('SELECT * FROM gallery_images ORDER BY sort_order ASC, created_at DESC')
    return NextResponse.json({ success: true, images })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  if (!verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { src, category, title, description, alt, sort_order } = await request.json()
    const [result] = await pool.execute(
      'INSERT INTO gallery_images (src, category, title, description, alt, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      [src, category, title, description || '', alt || '', sort_order || 0]
    )
    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function PATCH(request) {
  if (!verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id, src, category, title, description, alt, sort_order } = await request.json()
    await pool.execute(
      'UPDATE gallery_images SET src=?, category=?, title=?, description=?, alt=?, sort_order=? WHERE id=?',
      [src, category, title, description || '', alt || '', sort_order || 0, id]
    )
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(request) {
  if (!verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await request.json()
    await pool.execute('DELETE FROM gallery_images WHERE id=?', [id])
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}