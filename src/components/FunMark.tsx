import logo from '../assets/funfac-logo.png'

interface FunMarkProps {
  size: number
}

/** The FUN gear. Decorative: the text next to it carries the meaning. */
export default function FunMark({ size }: FunMarkProps) {
  return <img src={logo} width={size} height={size} alt="" />
}
