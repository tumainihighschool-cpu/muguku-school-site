import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(request) {
  try {
    const { name, email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const [existing] = await pool.execute(
      'SELECT id FROM newsletter_subscribers WHERE email = ?',
      [email]
    )

    if (existing.length > 0) {
      return NextResponse.json({ error: 'Already subscribed' }, { status: 409 })
    }

    await pool.execute(
      'INSERT INTO newsletter_subscribers (name, email) VALUES (?, ?)',
      [name || null, email]
    )

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Subscribe error:', error)
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}