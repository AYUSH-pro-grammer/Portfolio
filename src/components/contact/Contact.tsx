
import './contact.css'

import { useLazyJson } from '../../lib/useLazyJson'
import Lottie from 'lottie-react'

import { Link } from 'react-router-dom'
import { useRef } from 'react'

const Contact = () => {
  const CatOnref = useRef(null)
  const contactCat = useLazyJson(() => import('../../assets/json/contactCat.json'))
  

  return (
    <div className='mainContyCOnt'>

            
    <div className='contactOverVIew'>

        <div className='otherCOntY'>


        <h2 className='contactTitleO'>Do you have a project idea you'd <br />like to discuss?</h2>
        

              <br />


        <Link to="/contact" className='NoListStyle conectBUtton0'>
          <span className='contactMeText contactMeTextuu'>Contact Me</span>
        </Link>


<div className='lottieContCat' aria-hidden='true'>

          {contactCat && <Lottie
        lottieRef={CatOnref}
        animationData={contactCat}
        loop = {true}

        />}



</div>



        </div>

    </div>

    </div>
  )
}

export default Contact
