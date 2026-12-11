import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import nodemailer from 'nodemailer'

const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required')
}

function verifyToken(token) {
  try {
    jwt.verify(token.value, JWT_SECRET)
    return true
  } catch {
    return false
  }
}

// GET - fetch all subscribers
export async function GET(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [subscribers] = await pool.execute(
      'SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC'
    )

    return NextResponse.json({ success: true, data: subscribers }, { status: 200 })
  } catch (error) {
    console.error('Get subscribers error:', error)
    return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 })
  }
}

// POST - send newsletter to selected subscribers
export async function POST(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { subject, message, recipientIds } = await request.json()

    if (!subject || !message || !recipientIds?.length) {
      return NextResponse.json({ error: 'Subject, message, and recipients are required' }, { status: 400 })
    }

    const placeholders = recipientIds.map(() => '?').join(',')
    const [subscribers] = await pool.execute(
      `SELECT email, name FROM newsletter_subscribers WHERE id IN (${placeholders}) AND status = 'active'`,
      recipientIds
    )

    if (!subscribers.length) {
      return NextResponse.json({ error: 'No active subscribers found' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #8B1A1A; padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Muguku Tumaini School</h1>
        </div>
        <div style="padding: 30px; background: #fff; line-height: 1.7; color: #333;">
          ${message.replace(/\n/g, '<br/>')}
        </div>
        <div style="background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #888;">
          © ${new Date().getFullYear()} Muguku Tumaini School. Redhill-Tigoni, Limuru, Kenya.
        </div>
      </div>
    `

    let sent = 0
    for (const subscriber of subscribers) {
      try {
        await transporter.sendMail({
          from: `"Muguku Tumaini School" <${process.env.SMTP_USER}>`,
          to: subscriber.email,
          subject,
          html: htmlContent,
        })
        sent++
      } catch (err) {
        console.error(`Failed to send to ${subscriber.email}:`, err)
      }
    }

    return NextResponse.json({
      success: true,
      message: `Newsletter sent to ${sent} of ${subscribers.length} subscribers`
    }, { status: 200 })
  } catch (error) {
    console.error('Send newsletter error:', error)
    return NextResponse.json({ error: 'Failed to send newsletter' }, { status: 500 })
  }
}

// DELETE - remove a subscriber
export async function DELETE(request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    await pool.execute('DELETE FROM newsletter_subscribers WHERE id = ?', [id])

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Delete subscriber error:', error)
    return NextResponse.json({ error: 'Failed to delete subscriber' }, { status: 500 })
  }
}