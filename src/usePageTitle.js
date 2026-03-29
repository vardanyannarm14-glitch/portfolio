import { useEffect } from 'react'

export const usePageTitle = (pathname) => {
  useEffect(() => {
    switch (pathname) {
      case '/home':
        document.title = 'My Portfolio | Home'
        break
      case '/projects':
        document.title = 'My Portfolio | Projects'
        break
      case '/resume':
        document.title = 'My Portfolio | Resume'
        break
      case '/contact':
        document.title = 'My Portfolio | Contact'
        break
      case '/blog':
        document.title = 'My Portfolio | Blog'
        break
      default:
        document.title = 'My Portfolio'
    }
  }, [pathname])
}