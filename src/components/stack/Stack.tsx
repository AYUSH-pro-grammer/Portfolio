import './stack.css'


import react from '../../assets/teachy/react.svg'
import python from '../../assets/teachy/python.svg'
import django from '../../assets/teachy/django.svg'
import figma from '../../assets/teachy/figma.svg'
import pandas from '../../assets/teachy/pandas.svg'

import { Link } from 'react-router-dom'
import sql from '../../assets/teachy/sql.svg'



const Stack = () => {
  return (
    <div className='mainStackCont'>

        <h2 className='stackHeading'>Stack</h2>

        <div className='stackWhiteBox'>

                <div className='techStackConters'>

                        <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={react} alt="React" className='teactStackIcons'/>

                            </div>
                            <p className='headingOfTechstackTtitle'>React</p>
                        </div>

                                                <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={python} alt="Python" className='teactStackIcons'/>
                            </div>
                            <p className='headingOfTechstackTtitle'>Python</p>
                        </div>

                                                <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={django} alt="Django" className='teactStackIcons'/>


                            </div>
                            <p className='headingOfTechstackTtitle'>Django</p>
                        </div>

                                                <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={figma} alt="Figma" className='teactStackIcons'/>


                            </div>
                            <p className='headingOfTechstackTtitle'>Figma</p>
                        </div>

                                                <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={sql} alt="PostgreSQL" className='teactStackIcons'/>


                            </div>
                            <p className='headingOfTechstackTtitle'>PostgreSQL</p>
                        </div>

                                                <div className='techStackOnlyCont'>
                            <div className='imageBoxTechStack'>
                                <img src={pandas} alt="Pandas" className='teactStackIcons'/>


                            </div>
                            <p className='headingOfTechstackTtitle'>Pandas</p>
                        </div>


                </div>

                
                <div className='viewMoreTechStack'>



                    <Link to="/stack" className='NoListStyle'>

<div className='gapygap'> </div>


                    <span className='niewmoveTExtTECH'>View More</span>

                    
                                
                    </Link>
                    


                </div>


        </div>
      
    </div>
  )
}

export default Stack
