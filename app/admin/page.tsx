'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import Link from 'next/link'
import { FileText, Users, Settings, BarChart, Plus, Edit, Trash2 } from 'lucide-react'

export default function AdminPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/login')
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.role !== 'admin') {
    return null
  }

  // Mock data for CMS
  const recentNews = [
    { id: 1, title: 'Нова регулатива за авторски права', date: '2024-01-15', status: 'Објавено' },
    { id: 2, title: 'Воркшоп за млади автори', date: '2024-01-10', status: 'Објавено' },
    { id: 3, title: 'Нова веб-страна', date: '2024-01-01', status: 'Објавено' },
  ]

  const stats = [
    { label: 'Вкупно вести', value: '24', icon: FileText },
    { label: 'Активни клиенти', value: '156', icon: Users },
    { label: 'Консултации овој месец', value: '42', icon: BarChart },
  ]

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Админ Панел
          </h1>
          <p className="text-gray-600">
            Добредојдовте, {user?.name}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Брзи Акции</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link
              href="/admin/blog/new"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-primary-600" />
              <span className="font-medium">Нова блог статија</span>
            </Link>
            <Link
              href="/admin/blog"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText className="w-5 h-5 text-primary-600" />
              <span className="font-medium">Управување со блог</span>
            </Link>
            <Link
              href="/admin/news/new"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-primary-600" />
              <span className="font-medium">Нова вест</span>
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-5 h-5 text-primary-600" />
              <span className="font-medium">Подесувања</span>
            </Link>
          </div>
        </div>

        {/* Recent News */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Неодамнешни Вести</h2>
            <Link
              href="/admin/news"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              Види сите →
            </Link>
          </div>
          <div className="space-y-4">
            {recentNews.map((news) => (
              <div
                key={news.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{news.title}</h3>
                  <p className="text-sm text-gray-500">
                    {news.date} • {news.status}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

