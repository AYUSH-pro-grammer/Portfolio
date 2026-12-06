import { Link } from 'react-router-dom'
import './foot.css'

const Foot = () => {
  return (
    <footer>
      <div className='dataofHereData'>
        <p className='textFOoter'>© Copyright {new Date().getFullYear()} by AYUSH</p>
        <span className='textFOoter' aria-hidden='true'>|</span>
        <Link to='/privacy' className='textFOoter'>Privacy Policy</Link>
        <Link to='/cookies' className='textFOoter'>Cookie Policy</Link>
        <span className='textFOoter' aria-hidden='true'>|</span>
        <p className='textFOoter'>Created With React</p>
      </div>
    </footer>
  )
}

export default Foot
