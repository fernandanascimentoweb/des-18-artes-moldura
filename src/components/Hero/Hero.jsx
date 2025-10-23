import React, { useState } from 'react'
import './hero.css'
import heroImage from '../../assets/image.png'
import Navbar from '../Navbar/Navbar';



const Hero = () => {

    const [activeIndex, setActiveIndex] = useState(0);


    const items = [
        {
            title: "Van Gogh (1853–1890)", content: 'By Van Gogh', 
            desc: 'Van Gogh foi um pintor holandês do final do século XIX. Seus trabalhos foram valorizados depois de sua morte e tiveram grande influência na arte do século seguinte.'
        },
        {
            title: "Michelangelo (1475–1570)", content: 'Michelangelo', 
            desc: 'foi um dos maiores artistas do Renascimento, destacando-se como pintor, escultor e arquiteto italiano.'},
        {
            title:"Leonardo Da Vinci (1452–1519)", 
            content: 'Leonardo Da Vinci',
            desc: 'Leonardo da Vinci foi um polímata italiano do Renascimento, famoso por suas contribuições em diversas áreas como arte, ciência, engenharia, anatomia e invenção.'
        },
    ]

  return (
    <section className='hero' style={{ backgroundImage: `url(${heroImage})` }} >
        <Navbar />
        <div className='container'>
        <div className='hero-content'>
            <h1>Pinturas Van Gogh</h1>
            <p>Van Gogh é tido como o maior expoente do pós-impressionismo.  Alguns apontam em suas obras os primeiros sinais do expressionismo</p>
            <h4>Explore mais</h4>

            <div className='hero-list-container'>
                <ul className='hero-list'>
                    {items.map((item, index) => (
                        <li key={index} 
                        className={activeIndex === index ? 'active' : ''} 
                        onClick={() => setActiveIndex(index)}>
                            {item.content}
                            
                        </li>
                    ))}
                </ul>

                <div className='hero-item-content'>
                    <h3>
                        {items[activeIndex].content}
                    </h3>
                    <p>
                        {items[activeIndex].desc}
                    </p>
                </div>
            </div>
        </div>
    </div>
    </section>
  )
}

export default Hero