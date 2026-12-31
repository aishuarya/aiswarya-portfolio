import { useRef } from 'react'
import { profile } from '../data/profile'
import { products } from '../data/production'
import { posts } from '../lib/posts'

const links = [
  { href: '/#work', label: 'Work' },
  ...(products.length ? [{ href: '/#production', label: 'Production' }] : []),
  { href: '/#ai', label: 'AI projects' },
  { href: '/#experience', label: 'Experience' },
  ...(posts.length ? [{ href: '/posts', label: 'Posts' }] : []),
  { href: '/articles', label: 'Articles' },
  { href: '/tools', label: 'Tools' },
  { href: '/#channels', label: 'Videos' },
  { href: '/#contact', label: 'Contact' },
]

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => menu.current?.removeAttribute('open')
  const items = links.map((link) => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)

  return (
    <header className="header">
      <div className="wrap">
        <a className="wordmark" href="/#main">
          <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" /><path d="M6 10h11M11 16h10M17 22h9" /></svg>
          {profile.name}
        </a>
        <nav className="nav" aria-label="Main">{items}</nav>
        <details className="menu" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Main, mobile">{items}</nav>
        </details>
      </div>
    </header>
  )
}
