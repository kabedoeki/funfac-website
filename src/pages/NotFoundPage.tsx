import Notice from '../components/Notice.tsx'

export default function NotFoundPage() {
  return (
    <Notice heading="ERROR 404">
      <p>
        The page you are looking for does not exist, or encountered an error
        during loading.
      </p>
      <p>Try refreshing, or closing the page.</p>
    </Notice>
  )
}
