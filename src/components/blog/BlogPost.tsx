// src/components/blog/BlogPost.tsx
'use client';

import { useState, useEffect } from 'react';
import { BlogPost as BlogPostType } from '@/types/blog';
import BlogHeader from './BlogHeader';
import BlogContent from './BlogContent';
import TableOfContents from './TableOfContents';
import ReadingProgress from './ReadingProgress';
import AuthorBio from './AuthorBio';
import RelatedPosts from './RelatedPosts';
import BlogCTA from './BlogCTA';
import ShareButtons from './ShareButtons';

interface BlogPostProps {
  post: BlogPostType;
}

export default function BlogPost({ post }: BlogPostProps) {
  const [headings, setHeadings] = useState<Array<{ id: string; text: string; level: number }>>([]);
  const [showToc, setShowToc] = useState(false);

  useEffect(() => {
    // Extract headings from content for table of contents
    const extractHeadings = () => {
      const headingElements = document.querySelectorAll('h2, h3, h4');
      const headingData = Array.from(headingElements).map((heading) => ({
        id: heading.id,
        text: heading.textContent || '',
        level: parseInt(heading.tagName.charAt(1)),
      }));
      setHeadings(headingData);
      setShowToc(post.content.length > 1500 && headingData.length > 3);
    };

    // Wait for content to render
    setTimeout(extractHeadings, 100);
  }, [post.content]);

  return (
    <article className="min-h-screen bg-white">
      <ReadingProgress />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <a href="/" className="hover:text-blue-600">Home</a>
          <span>/</span>
          <a href="/blog" className="hover:text-blue-600">Blog</a>
          <span>/</span>
          <a href={`/blog/category/${post.category.slug}`} className="hover:text-blue-600">
            {post.category.name}
          </a>
          <span>/</span>
          <span className="text-gray-900 font-medium">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <BlogHeader post={post} />
            
            <div className="flex items-start gap-8">
              <div className="flex-1">
                <BlogContent post={post} />
                
                {/* Social Sharing */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Share this article
                  </h3>
                  <ShareButtons post={post} />
                </div>

                {/* Author Bio */}
                <div className="mt-12">
                  <AuthorBio author={post.author} />
                </div>

                {/* CTA Section */}
                <div className="mt-12">
                  <BlogCTA post={post} />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Reading Progress */}
              <div className="lg:hidden">
                <ReadingProgress />
              </div>

              {/* Table of Contents */}
              {showToc && (
                <div className="hidden lg:block">
                  <TableOfContents headings={headings} />
                </div>
              )}

              {/* Author Bio Card */}
              <div className="bg-gray-50 rounded-lg p-6">
                <AuthorBio author={post.author} compact />
              </div>

              {/* Newsletter Signup */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Get Carpet Care Tips
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Subscribe to our newsletter for expert cleaning tips and special offers.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="mt-16">
          <RelatedPosts currentPost={post} />
        </div>
      </div>
    </article>
  );
}