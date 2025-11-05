// src/components/admin/BlogAdmin.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  BarChart3, 
  Calendar, 
  Clock, 
  Edit, 
  Eye, 
  FileText, 
  PlusCircle, 
  Settings, 
  Star,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PostList } from './PostList'
import { BlogAnalytics } from './BlogAnalytics'
import { BulkActions } from './BulkActions'

interface BlogStats {
  totalPosts: number
  totalViews: number
  averageRating: number
  scheduledPosts: number
  draftPosts: number
  pendingReview: number
  totalComments: number
  activeUsers: number
}

interface BlogPost {
  id: string
  title: string
  slug: string
  status: 'draft' | 'published' | 'scheduled' | 'pending'
  views: number
  createdAt: string
  publishedAt?: string
  author: {
    name: string
    email: string
  }
}

interface BlogAdminProps {
  initialStats: BlogStats
  initialPosts: BlogPost[]
}

export function BlogAdmin({ initialStats, initialPosts }: BlogAdminProps) {
  const [stats, setStats] = useState<BlogStats>(initialStats)
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts)
  const [selectedPosts, setSelectedPosts] = useState<string[]>([])
  const [view, setView] = useState<'dashboard' | 'posts' | 'analytics'>('dashboard')
  const router = useRouter()

  const refreshStats = async () => {
    try {
      const response = await fetch('/api/admin/blog/stats')
      const newStats = await response.json()
      setStats(newStats)
    } catch (error) {
      console.error('Failed to refresh stats:', error)
    }
  }

  const refreshPosts = async () => {
    try {
      const response = await fetch('/api/admin/blog/posts')
      const newPosts = await response.json()
      setPosts(newPosts)
    } catch (error) {
      console.error('Failed to refresh posts:', error)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      refreshStats()
      refreshPosts()
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const StatCard = ({ title, value, icon: Icon, description, color = "blue" }: {
    title: string
    value: number | string
    icon: any
    description?: string
    color?: "blue" | "green" | "yellow" | "red"
  }) => {
    const colorClasses = {
      blue: "text-blue-600 bg-blue-100",
      green: "text-green-600 bg-green-100",
      yellow: "text-yellow-600 bg-yellow-100",
      red: "text-red-600 bg-red-100"
    }

    return (
      <Card>
        <CardContent className="flex items-center p-6">
          <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {description && (
              <p className="text-xs text-gray-500">{description}</p>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (view === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Blog Analytics</h1>
          <Button
            variant="outline"
            onClick={() => setView('dashboard')}
          >
            Back to Dashboard
          </Button>
        </div>
        <BlogAnalytics />
      </div>
    )
  }

  if (view === 'posts') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Manage Posts</h1>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={() => setView('dashboard')}
            >
              Back to Dashboard
            </Button>
            <Button onClick={() => router.push('/admin/blog/new')}>
              <PlusCircle className="h-4 w-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>

        {selectedPosts.length > 0 && (
          <BulkActions
            selectedPosts={selectedPosts}
            onAction={() => {
              setSelectedPosts([])
              refreshPosts()
            }}
          />
        )}

        <PostList
          posts={posts}
          selectedPosts={selectedPosts}
          onSelectionChange={setSelectedPosts}
          onPostUpdate={refreshPosts}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Administration</h1>
          <p className="text-gray-600 mt-1">Manage your blog content and performance</p>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            onClick={() => router.push('/admin/blog/settings')}
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button onClick={() => router.push('/admin/blog/new')}>
            <PlusCircle className="h-4 w-4 mr-2" />
            New Post
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Posts"
          value={stats.totalPosts}
          icon={FileText}
          description="Published content"
          color="blue"
        />
        <StatCard
          title="Total Views"
          value={stats.totalViews.toLocaleString()}
          icon={Eye}
          description="All-time views"
          color="green"
        />
        <StatCard
          title="Avg Rating"
          value={stats.averageRating.toFixed(1)}
          icon={Star}
          description="User ratings"
          color="yellow"
        />
        <StatCard
          title="Active Users"
          value={stats.activeUsers}
          icon={Users}
          description="This month"
          color="blue"
        />
      </div>

      {/* Content Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Scheduled Posts"
          value={stats.scheduledPosts}
          icon={Calendar}
          description="Ready to publish"
          color="blue"
        />
        <StatCard
          title="Draft Posts"
          value={stats.draftPosts}
          icon={Edit}
          description="Work in progress"
          color="yellow"
        />
        <StatCard
          title="Pending Review"
          value={stats.pendingReview}
          icon={Clock}
          description="Awaiting approval"
          color="red"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              className="h-20 flex flex-col"
              variant="outline"
              onClick={() => setView('posts')}
            >
              <FileText className="h-6 w-6 mb-2" />
              Manage Posts
            </Button>
            <Button
              className="h-20 flex flex-col"
              variant="outline"
              onClick={() => setView('analytics')}
            >
              <BarChart3 className="h-6 w-6 mb-2" />
              View Analytics
            </Button>
            <Button
              className="h-20 flex flex-col"
              variant="outline"
              onClick={() => router.push('/admin/blog/settings')}
            >
              <Settings className="h-6 w-6 mb-2" />
              Blog Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts Preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Posts</CardTitle>
            <CardDescription>Latest blog content and status</CardDescription>
          </div>
          <Button
            variant="ghost"
            onClick={() => setView('posts')}
          >
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {posts.slice(0, 5).map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{post.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                    <span>By {post.author.name}</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span>{post.views} views</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    post.status === 'published' ? 'bg-green-100 text-green-800' :
                    post.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    post.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {post.status}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => router.push(`/admin/blog/edit/${post.id}`)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}