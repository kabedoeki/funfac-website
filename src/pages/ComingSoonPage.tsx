import Notice from '../components/Notice.tsx'

/** Stands in at the address of every page that is not made yet. */
export default function ComingSoonPage() {
  return (
    <Notice heading="Coming Soon!">
      <p>
        We're still working on this one. Please be patient and we'll get to it
        soon.
      </p>
      <p>Apologies for the inconvenience!</p>
    </Notice>
  )
}
