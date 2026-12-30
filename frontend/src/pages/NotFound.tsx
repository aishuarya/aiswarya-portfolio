import { Layout } from '../components/Layout'

export function NotFound() {
  return (
    <Layout>
      <section className="wrap not-found">
        <h1>There is no page at this address.</h1>
        <p>It may have moved, or the link may have a typo.</p>
        <a className="button primary" href="/">Go to the home page</a>
      </section>
    </Layout>
  )
}
