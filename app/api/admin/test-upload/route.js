import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

export async function GET() {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    const result = await cloudinary.api.ping()

    return NextResponse.json({ success: true, cloudinary: result })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
      http_code: error.http_code || null,
      error_name: error.name || null,
      env: {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY ? '✓ set' : '✗ missing',
        api_secret: process.env.CLOUDINARY_API_SECRET ? '✓ set' : '✗ missing',
      }
    })
  }
}