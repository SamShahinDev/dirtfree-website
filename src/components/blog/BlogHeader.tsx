// src/components/blog/BlogHeader.tsx
'use client';

import Image from 'next/image';
import { BlogPost } from '@/types/blog';
import ShareButtons from './ShareButtons';

interface BlogHeaderProps {
  post: BlogPost;
}

export default function BlogHeader({ post }: BlogHeaderProps) {
  const calculateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <header className="mb-12">
      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
          {post.category.name}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
        {post.title}
      </h1>

      {/* Meta Information */}
      <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
        <div className="flex items-center gap-3">
          <Image
            src={post.author.avatar || '/default-avatar.jpg'}
            alt={post.author.name}
            width={32}
            height={32}
            className="rounded-full"
          />
          <span className="font-medium text-gray-900">
            By {post.author.name}
          </span>
        </div>
        
        <span>•</span>
        <span>{formatDate(post.publishedAt)}</span>
        
        <span>•</span>
        <span>{calculateReadingTime(post.content)} min read</span>
        
        {post.views && (
          <>
            <span>•</span>
            <span>{post.views.toLocaleString()} views</span>
          </>
        )}
      </div>

      {/* Desktop Sharing */}
      <div className="hidden md:block mb-8">
        <ShareButtons post={post} />
      </div>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-8">
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Mobile Sharing */}
      <div className="md:hidden mb-8">
        <ShareButtons post={post} />
      </div>
    </header>
  );
}