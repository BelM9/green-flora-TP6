import React from 'react'
import CareScale from './CareScale'
import '../styles/PlantItem.css'

export default function PlantItem({ id, cover, name, water, light }) {
    function handleClick(plantName) {
        // console.log(' Ceci est un clic ')
        alert(`Vous voulez acheter 1 ${plantName} ? Très bon choix `)      }
      
    return (
        <li key={id} className='gf-plant-item' onClick={() => handleClick(name)}>
            <img className='gf-plant-item-cover' src={cover} alt={`${name} cover`} />
            {name}
            <div>
                <CareScale careType='water' scaleValue={water} />
                <CareScale careType='light' scaleValue={light} />
            </div>
        </li>
    )
}

function handleClick(plantName) {
    /* console.log('Ceci est un clic') */
    alert(`Vous voulez acheter 1 ${plantName} ? Très bon choix `)
}
