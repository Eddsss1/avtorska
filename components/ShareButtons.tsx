'use client'

import { FacebookShareButton, FacebookMessengerShareButton, TwitterShareButton } from 'react-share'
import { Facebook, MessageCircle, Twitter } from 'lucide-react'

interface ShareButtonsProps {
  url: string
  title: string
}

const ShareButtons = ({ url, title }: ShareButtonsProps) => {
  return (
    <div className="flex items-center space-x-2">
      <FacebookShareButton url={url} title={title}>
        <Facebook className="w-4 h-4 text-gray-600 hover:text-primary-600 transition-colors cursor-pointer" />
      </FacebookShareButton>
      <FacebookMessengerShareButton url={url} title={title} appId="your-app-id">
        <MessageCircle className="w-4 h-4 text-gray-600 hover:text-primary-600 transition-colors cursor-pointer" />
      </FacebookMessengerShareButton>
      <TwitterShareButton url={url} title={title}>
        <Twitter className="w-4 h-4 text-gray-600 hover:text-primary-600 transition-colors cursor-pointer" />
      </TwitterShareButton>
    </div>
  )
}

export default ShareButtons

