import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(request) {
  try {
    const data = await request.json()
    const { name, email, phone, visitType, pathway, grade, message, formType } = data

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      )
    }

    const [result] = await pool.execute(
      `INSERT INTO contact_submissions 
       (name, email, phone, visit_type, pathway, grade, message, form_type) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, visitType || null, pathway || null, grade || null, message || null, formType || 'contact']
    )

    return NextResponse.json(
      { success: true, message: 'Contact form submitted successfully', id: result.insertId },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}