import { Link } from 'react-router-dom'
import './header.css'

import hello from '../../assets/json/hello.json'
import greendot from '../../assets/json/greendot.json'

import { useRef } from 'react'
import Lottie from 'lottie-react'
const Header = () => {

  const newRaf = useRef(null)
  const greenRef = useRef(null)
  return (
    <div className='header-cont'>



        <div className='header-navbar'>

        <h1 className='header-heading'>
            <span className='totleOfanimintion'>Hey,</span>
            


            <span className='helloAnimintion' aria-hidden='true'>
              <Lottie
               lottieRef={newRaf}
               animationData={hello}
               loop={true}
               className='helosjkb'
              />
            </span>
            
            
             
            <span className='totleOfanimintion'>I'm Ayush!</span>

        </h1>


                            
                            <div className='contactWallabth'>

                              <div className='mainContGreen'>



      <Lottie
        lottieRef={greenRef}
        animationData={greendot}
        loop={true}
        className='greenDotAni'

      />

                                <p className='projectAvail'>Working on something</p>


                              </div>


                              <Link to="/contact" className='NoListStyle header-contact-button'>Contact Me</Link>


                            </div>

        
        </div>
<br />

    <p className='lightText'>📍 Based in India</p>

    </div>
  )
}

export default Header
