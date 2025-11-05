// src/components/blog/CategoryHeader.tsx
import { ChevronRightIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

interface CategoryHeaderProps {
  category: {
    name: string
    slug: string
    config: {
      color: string
      description: string
    }
  }
  totalPosts: number
}

export function CategoryHeader({ category, totalPosts }: CategoryHeaderProps) {
  return (
    <div 
      className="relative py-16 px-4 sm:px-6 lg:px-8"
      style={{
        background: `linear-gradient(135deg, ${category.config.color}15 0%, ${category.config.color}25 100%)`
      }}
    >
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='${category.config.color.replace('#', '%23')}' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link 
            href="/" 
            className="hover:text-gray-900 transition-colors"
          >
            Home
          </Link>
          <ChevronRightIcon className="h-4 w-4" />
          <Link 
            href="/blog" 
            className="hover:text-gray-900 transition-colors"
          >
            Blog
          </Link>
          <ChevronRightIcon className="h-4 w-4" />
          <span className="text-gray-900 font-medium">
            {category.name}
          </span>
        </nav>

        {/* Header Content */}
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.name} Articles
          </h1>
          
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">
            {category.config.description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: category.config.color }}
              />
              <span className="text-gray-600">
                {totalPosts} article{totalPosts !== 1 ? 's' : ''}
              </span>
            </div>

            <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-900 hover:bg-gray-800 transition-colors">
              Subscribe to Updates
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}