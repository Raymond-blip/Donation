import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, Clock, Heart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BLOG_POSTS, getPostBySlug, formatPostDate } from '@/lib/blog'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to blog
          </Link>
          <Badge variant="sage" className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-white/60">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatPostDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            <span>By {post.author}</span>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-10">
        <div className="rounded-3xl overflow-hidden shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt={post.title} className="w-full h-72 md:h-96 object-cover" />
        </div>
      </div>

      {/* Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          {post.blocks.map((block, i) =>
            block.type === 'heading' ? (
              <h2 key={i} className="text-2xl font-bold text-[#252B29] pt-4">
                {block.text}
              </h2>
            ) : (
              <p key={i} className="text-[#3a4240] text-lg leading-relaxed">
                {block.text}
              </p>
            ),
          )}
        </div>
      </article>

      {/* CTA */}
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-[#153D35] rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Inspired to give?</h2>
            <p className="text-white/70 mb-6">
              Your donation funds campaigns like the ones in this story.
            </p>
            <Link href="/donate">
              <Button size="xl" variant="white">
                <Heart className="w-5 h-5 fill-[#153D35]" />
                Donate now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#252B29] mb-8">More from the blog</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8e4] hover:shadow-lg transition-shadow"
              >
                <Badge variant="sage" className="mb-3">{item.category}</Badge>
                <h3 className="font-bold text-[#252B29] mb-2 leading-snug group-hover:text-[#153D35] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#6b7675] text-sm leading-relaxed">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
