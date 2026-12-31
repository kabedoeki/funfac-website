import gear from '../assets/gear-watermark.svg'
import './Watermark.css'

/** The gear in the middle of a panel, behind the content. */
export default function Watermark() {
  return <img className="watermark" src={gear} alt="" />
}
