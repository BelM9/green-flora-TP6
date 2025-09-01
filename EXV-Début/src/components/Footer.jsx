import { useState } from 'react'
import '../styles/Footer.css'

function Footer() {
	const [inputValue, setInputValue] = useState('')

	return (
		<footer className='gf-footer'>
			<div className='gf-footer-elem'>
				Pour les passionnés de plantes 🌿🌱🌵
			</div>
			<div className='gf-footer-elem'>Laissez-nous votre mail :</div>
		</footer>
	)
}

export default Footer
