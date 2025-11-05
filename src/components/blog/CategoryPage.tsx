// src/components/blog/CategoryPage.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CategoryHeader } from './CategoryHeader'
import { CategoryNavigation } from './CategoryNavigation'
import { CategoryDescription } from './CategoryDescription'
import { CategoryPosts } from './CategoryPosts'
import { CategorySidebar } from './CategorySidebar'
import { CategoryCTA } from './CategoryCTA'
import { CategoryStats } from './CategoryStats'
import { Newsletter } from './Newsletter'
import { RelatedCategories } from './RelatedCategories'

interface CategoryPageProps {
  category: {
    id: string
    name: string
    slug: string
    description: string
    postCount: number
    config: {
      color: string
      description: string
      services: string[]
      cta: string
      ctaLink: string
    }
    posts: BlogPost[]
    totalPosts: number
    currentPage: number
    totalPages: number
    sortBy: string
    searchTerm: string
  }
}

export function CategoryPage({ category }: CategoryPageProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)

  // Handle search and filter changes
  const handleSearchChange = (search: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (search) {
      params.set('search', search)
    } else {
      params.delete('search')
    }
    params.set('page', '1') // Reset to first page
    router.push(`/blog/category/${category.slug}?${params.toString()}`)
  }

  const handleSortChange = (sort: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', sort)
    params.set('page', '1') // Reset to first page
    router.push(`/blog/category/${category.slug}?${params.toString()}`)
  }

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', page.toString())
    router.push(`/blog/category/${category.slug}?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": `${category.name} Articles`,
            "description": category.config.description,
            "url": `https://chemdryhouston.com/blog/category/${category.slug}`,
            "publisher": {
              "@type": "Organization",
              "name": "Chem-Dry Houston",
              "logo": "https://chemdryhouston.com/logo.png"
            },
            "mainEntity": {
              "@type": "ItemList",
              "numberOfItems": category.totalPosts,
              "itemListElement": category.posts.map((post, index) => ({
                "@type": "Article",
                "position": index + 1,
                "name": post.title,
                "url": `https://chemdryhouston.com/blog/${post.slug}`
              }))
            }
          })
        }}
      />

      {/* Category Header */}
      <CategoryHeader 
        category={category}
        totalPosts={category.totalPosts}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Navigation */}
        <CategoryNavigation 
          currentCategory={category.slug}
          searchTerm={category.searchTerm}
          sortBy={category.sortBy}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Category Description */}
            <CategoryDescription category={category} />

            {/* Category Stats */}
            <CategoryStats 
              totalPosts={category.totalPosts}
              category={category.name}
              searchTerm={category.searchTerm}
            />

            {/* Posts Grid */}
            <CategoryPosts 
              posts={category.posts}
              currentPage={category.currentPage}
              totalPages={category.totalPages}
              onPageChange={handlePageChange}
              isLoading={isLoading}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <CategorySidebar 
              category={category}
              className="sticky top-8"
            />
          </div>
        </div>

        {/* Category CTA Section */}
        <CategoryCTA category={category} className="mt-12" />

        {/* Related Categories */}
        <RelatedCategories 
          currentCategory={category.slug} 
          className="mt-12"
        />

        {/* Newsletter Signup */}
        <Newsletter 
          category={category.name}
          className="mt-12"
        />
      </div>
    </div>
  )
}