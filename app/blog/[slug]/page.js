export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { notFound } from 'next/navigation'
import pool from '@/lib/db'

async function getPost(slug) {
  try {
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE slug = ? AND published = 1',
      [slug]
    )
    return posts[0] || null
  } catch (error) {
    console.error('Error fetching post:', error)
    return null
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: `${post.title} | Muguku Tumaini School`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image] : [],
    }
  }
}

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--navy)] to-[var(--gold)] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            ← Back to News
          </Link>
          <div className="text-[var(--gold)] font-semibold mb-4">{formattedDate}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
          <p className="text-xl opacity-90">{post.excerpt}</p>
        </div>
      </section>

      {/* Featured Image */}
      {post.image && (
        <section className="py-0 px-6">
          <div className="max-w-4xl mx-auto -mt-12">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className={`${post.image ? 'py-12' : 'py-16'} px-6`}>
        <div className="max-w-4xl mx-auto">
          <article
            className="prose prose-lg max-w-none glass-white p-8 md:p-12 rounded-3xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Link href="/blog" className="btn btn-secondary">
              ← Back to All News
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}