
import './navbar.css'
import { Link, useLocation } from 'react-router-dom';

import Lottie, { type LottieRefCurrentProps } from 'lottie-react';


import { useEffect, useRef } from 'react';


import nav from '../../assets/json/nav.json'

import arrowNav from '../../assets/json/arrowNav.json'
import { useLazyJson } from '../../lib/useLazyJson'

import { useState } from 'react'











const Navbar = () => {
      const lottieRef = useRef<LottieRefCurrentProps | null>(null);
      const lottieRef1 = useRef<LottieRefCurrentProps | null>(null);
      const lottieRef2 = useRef<LottieRefCurrentProps | null>(null);
      const lottieRef3 = useRef<LottieRefCurrentProps | null>(null);
      const userIconRef = useRef<LottieRefCurrentProps | null>(null);
      const Scan = useLazyJson(() => import('../../assets/json/Scan.json'));
 

    const { pathname } = useLocation()
    const dots = [
        pathname === '/',
        pathname.startsWith('/about'),
        pathname.toLowerCase().startsWith('/project'),
        pathname.startsWith('/stack'),
        pathname.startsWith('/contact'),
    ] 




    const [isSidebar, changeSidebar] = useState(false)

    // Close the phone menu with Escape, and whenever the page changes.
    useEffect(() => {
        if (!isSidebar) return
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') changeSidebar(false) }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isSidebar])
    useEffect(() => { changeSidebar(false) }, [pathname])

    function toggleSidebar(){
        changeSidebar(!isSidebar)
        
    }

    








  return (
<>
<nav className='contofNavCont'>
       <nav className='navbar-cont'>
        <div className='navbar-header'>
            <div className='navbar-image' aria-hidden='true' 
            


      onMouseEnter={() => userIconRef.current?.play()}
      onMouseLeave={() => userIconRef.current?.stop()}


            >


                 {Scan && <Lottie
                            lottieRef={userIconRef}
                            animationData={Scan}
                            loop={false}

                            className='animntionNAVlottiAb'
                        />}


            </div>

            <div className='navbar-header-titles'>
                <p className='navbar-title-one'>Ayush Kumar</p>
                <p className='navbar-title-two'>Software Dev.</p>
            </div>

        </div>


<div className='boxyBoxOfNavv'>






            <div className='navbar-links'>


<Link to="/" className='NoListStyle'>
            <div className='navbar-links-element' onClick={()=>changeSidebar(false)}>
                <span className='navbar-icons-title'>Home</span>
                {dots[0] ? <div className='navbar-dot'></div>: <div></div> }

            </div>
</Link>


<Link to="/about" className='NoListStyle'>

            <div className='navbar-links-element'onClick={()=>changeSidebar(false)}>
                <span className='navbar-icons-title'>About</span>
                {dots[1] ? <div className='navbar-dot'></div>: <div></div> }

            </div>

            
</Link>



<Link to="/projects" className='NoListStyle'>

  <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Projects</span>
                {dots[2] ? <div className='navbar-dot'></div>: <div></div> }

            </div>


</Link>

<Link to="/stack" className='NoListStyle'>

            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Stack</span>
                {dots[3] ? <div className='navbar-dot'></div>: <div></div> }
            </div>


</Link>

<Link to="/contact" className='NoListStyle'>



            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Contact</span>
                {dots[4] ? <div className='navbar-dot'></div>: <div></div> }
            </div>

</Link>

<Link to="/blog" className='NoListStyle'>
            <div className='navbar-links-element' >
                <span className='navbar-icons-title'>Blog</span>
                <span className='navbar-blog-arrow' aria-hidden="true">↗</span>
            </div>
</Link>




    

        </div>



        <div className='navbar-links'>


<a href="mailto:ayushpro1428@gmail.com" target="_blank" rel="noopener noreferrer" className='a'>
    

                <div className='navbar-links-element OneElement' >
                <span className='navbar-icons-title'>Email</span>
                    <div className='animntionNAVlotti OneANi '>
                        <Lottie
                            lottieRef={lottieRef1}
                            animationData={arrowNav}
                            loop={true}
                            className='animntionNAVlottiA '
                        />
                    </div>
                

            </div>



</a>

<a href="https://github.com/AYUSH-pro-grammer" target="_blank" rel="noopener noreferrer" className='a'>


            <div className='navbar-links-element TwoElement' >
                <span className='navbar-icons-title'>Github</span>


                    <div className='animntionNAVlotti TwoANi'>
                        <Lottie
                            lottieRef={lottieRef2}
                            animationData={arrowNav}
                            loop={true}
                            className='animntionNAVlottiA'
                        />
                    </div>
                

            </div>  


</a>



<a href="https://linkedin.com/in/ayushpro1428" target="_blank" rel="noopener noreferrer" className='a'>


  <div className='navbar-links-element ThreeElement'  >
                <span className='navbar-icons-title'>Linkedin</span>


                                    <div className='animntionNAVlotti ThreeANi'>
                        <Lottie
                            lottieRef={lottieRef3}
                            animationData={arrowNav}
                            loop={true}
                            className='animntionNAVlottiA'
                        />
                    </div>
                

            </div>



</a>



        



    

        </div>



</div>






    </nav>


    
 </nav>

<nav className='navForMobile' aria-label='Main'>
    <Link to='/' className='NoListStyle navbarMobileTitles'>Ayush</Link>

    <button
        type='button'
        className='navbarMobileTitles navbarMenuButton'
        aria-label='Open menu'
        aria-expanded={isSidebar}
        aria-controls='mobile-menu'
        onClick={toggleSidebar}
    >≡</button>
</nav>




<nav id='mobile-menu' className={isSidebar ? 'SideBarNav': 'hideSidebar'} aria-label='Menu'>

<button type='button' className='sidebarNavCancal' aria-label='Close menu' onClick={toggleSidebar}>╳</button>

<div className='sidebarLinks'>


        <div className='navbar-links'>

<Link to="/" className='NoListStyle'>

            <div className='navbar-links-element' onClick={()=>changeSidebar(false)}>
                <span className='navbar-icons-title'>Home</span>
                {dots[0] ? <div className='navbar-dot'></div>: <div></div> }

            </div>

</Link>


<Link to="/about" className='NoListStyle'>

                     <div className='navbar-links-element'onClick={()=>changeSidebar(false)}>
                <span className='navbar-icons-title'>About</span>
                {dots[1] ? <div className='navbar-dot'></div>: <div></div> }
            </div>
      


</Link>


<Link to="/projects" className='NoListStyle'>

            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Projects</span>
                {dots[2] ? <div className='navbar-dot'></div>: <div></div> }

            </div>


</Link>


<Link to="/stack" className='NoListStyle'>


            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Stack</span>
                {dots[3] ? <div className='navbar-dot'></div>: <div></div> }
            </div>

</Link>


<Link to="/contact" className='NoListStyle'>


            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Contact</span>
                {dots[4] ? <div className='navbar-dot'></div>: <div></div> }
            </div>
</Link>

<Link to="/blog" className='NoListStyle'>
            <div className='navbar-links-element' onClick={()=>changeSidebar(false)} >
                <span className='navbar-icons-title'>Blog</span>
                <span className='navbar-blog-arrow' aria-hidden="true">↗</span>
            </div>
</Link>






   





        </div>

</div>






</nav>



            <div 
      onMouseEnter={() => lottieRef.current?.play()}
      onMouseLeave={() => lottieRef.current?.stop()}
      className="thisClassToThtat"
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={nav}
        loop={false}
        autoplay={false}
      />
    </div>



</>

 

  )
}

export default Navbar
