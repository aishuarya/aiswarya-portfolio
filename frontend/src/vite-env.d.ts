/// <reference types="vite/client" />
declare const __BUILD_DATE__: string
declare module '*.md' {
  const post: import('./lib/posts').Post
  export default post
}
