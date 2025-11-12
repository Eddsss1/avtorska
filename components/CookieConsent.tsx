'use client'

import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'
import Link from 'next/link'

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowConsent(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShowConsent(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShowConsent(false)
  }

  if (!showConsent) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3 flex-1">
          <Cookie className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-gray-700">
              Оваа веб-страна користи колачиња за да ви обезбеди подобро корисничко искуство.
              Со продолжување на користењето на веб-страната, вие се согласувате со користењето на колачиња.
              {' '}
              <Link href="/privatnost" className="text-primary-600 hover:underline">
                Повеќе информации
              </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={declineCookies}
            className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
          >
            Одбиј
          </button>
          <button
            onClick={acceptCookies}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors text-sm font-medium"
          >
            Прифати
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent

