export const dynamic = 'force-dynamic'

import BlogCard from '@/components/BlogCard'
import pool from '@/lib/db'

export const metadata = {
  title: 'News & Updates | Muguku Tumaini School',
  description: 'Stay updated with the latest news, achievements, and events from Muguku Tumaini Senior School.',
}

async function getPosts() {
  try {
    const [posts] = await pool.execute(
      'SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC'
    )
    return posts
  } catch (error) {
    console.error('Error fetching posts:', error)
    return []
  }
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--navy)] to-[var(--navy-light)] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl opacity-90">Stay connected with the Muguku Tumaini community</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 px-6 bg-gradient-to-br from-[var(--gold)]/5 to-[var(--navy)]/5">
        <div className="max-w-7xl mx-auto">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
              <p className="text-gray-500 text-lg">No posts available yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <BlogCard
                  key={post.id}
                  slug={post.slug}
                  icon={post.icon}
                  date={new Date(post.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                  title={post.title}
                  excerpt={post.excerpt}
                  image={post.image}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}