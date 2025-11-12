'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { FileText, Download, Clock, CheckCircle } from 'lucide-react'

export default function ClientsPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/klienti')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  // Mock data for client documents
  const documents = [
    {
      id: 1,
      name: 'Авторски договор - Проект X',
      type: 'Договор',
      date: '2024-01-10',
      status: 'Потпишан',
    },
    {
      id: 2,
      name: 'Лиценца за издание',
      type: 'Лиценца',
      date: '2024-01-05',
      status: 'Во процес',
    },
    {
      id: 3,
      name: 'Регистрација на дело',
      type: 'Регистрација',
      date: '2023-12-20',
      status: 'Завршено',
    },
  ]

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Заштитена Област - Клиенти
          </h1>
          <p className="text-gray-600">
            Добредојдовте, {user?.name}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Ваши Документи
          </h2>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{doc.name}</h3>
                    <p className="text-sm text-gray-500">
                      {doc.type} • {doc.date}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {doc.status === 'Завршено' && (
                      <span className="flex items-center text-green-600 text-sm">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        {doc.status}
                      </span>
                    )}
                    {doc.status === 'Во процес' && (
                      <span className="flex items-center text-yellow-600 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {doc.status}
                      </span>
                    )}
                    {doc.status === 'Потпишан' && (
                      <span className="flex items-center text-blue-600 text-sm">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        {doc.status}
                      </span>
                    )}
                    <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Информации
          </h2>
          <p className="text-gray-600 mb-4">
            Оваа област е резервирана за регистрирани клиенти. Овде можете да ги видите вашите документи,
            договори и други важни информации поврзани со вашата соработка со нас.
          </p>
          <p className="text-gray-600">
            Ако имате прашања или треба помош, не контактирајте на info@avtorska.com.mk или
            +389 12 345 678.
          </p>
        </div>
      </div>
    </div>
  )
}

