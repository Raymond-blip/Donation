import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { BLOG_POSTS, formatPostDate } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Stories, updates and guides from Kindora — how your generosity creates lasting change.',
}

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS

  return (
    <div className="min-h-screen bg-[#F8F8F4] pt-20">
      {/* Hero */}
      <section className="bg-[#153D35] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="sage" className="mb-4">Stories &amp; updates</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">The Kindora Blog</h1>
          <p className="text-white/70 text-lg">
            Field reports, transparency updates and practical guides on giving well.
          </p>
        </div>
      </section>

      {/* Featured post */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          >
            <div className="overflow-hidden rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-72 lg:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="sage">{featured.category}</Badge>
                <span className="text-sm text-[#6b7675]">Featured</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#252B29] mb-4 group-hover:text-[#153D35] transition-colors">
                {featured.title}
              </h2>
              <p className="text-[#6b7675] leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#6b7675] mb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatPostDate(featured.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {featured.readTime}
                </span>
                <span>By {featured.author}</span>
              </div>
              <span className="inline-flex items-center gap-2 text-[#153D35] font-semibold group-hover:gap-3 transition-all">
                Read the story
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Post grid */}
      <section className="py-16 bg-[#F8F8F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e2e8e4] flex flex-col hover:shadow-lg transition-shadow"
              >
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <Badge variant="sage" className="self-start mb-3">{post.category}</Badge>
                  <h3 className="font-bold text-[#252B29] mb-2 leading-snug group-hover:text-[#153D35] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[#6b7675] text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-[#6b7675]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatPostDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
