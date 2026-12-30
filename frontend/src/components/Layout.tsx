import type { ReactNode } from 'react'
import { profile } from '../data/profile'
import { BUILD_DATE } from '../data/site'
import { Header } from './Header'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap">
          <span>© {BUILD_DATE.slice(0, 4)} {profile.name}</span>
          <span>Built with React, Java and Spring Boot</span>
          <span>Also as plain text: <a href="/index.md">Markdown</a>, <a href="/llms.txt">llms.txt</a></span>
        </div>
      </footer>
    </>
  )
}
