import Notice from '../components/Notice.tsx'

interface ComingSoonPageProps {
  /** Where the back button leads. Home if left out. */
  backTo?: string
}

/** Stands in at the address of every page that is not made yet. */
export default function ComingSoonPage({ backTo }: ComingSoonPageProps) {
  return (
    <Notice heading="Coming Soon!" backTo={backTo}>
      <p>
        We're still working on this one. Please be patient and we'll get to it
        soon.
      </p>
      <p>Apologies for the inconvenience!</p>
    </Notice>
  )
}
