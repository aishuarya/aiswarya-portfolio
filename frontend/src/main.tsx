import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { findPage } from './pages'
import './styles.css'

const root = document.getElementById('root')!
const { Component } = findPage(window.location.pathname)
const app = <StrictMode><Component /></StrictMode>

// Built pages already contain their HTML, so React only attaches to it. `npm run dev` starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
