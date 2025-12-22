import React, { useContext } from 'react'
import FastReg from './Reg'
import Contacts from './Contacts'
import '../styles/Footer.css'
import Context from '../Context'
import { motion } from 'framer-motion'

export default function Footer() {

	const value = useContext(Context);
	
	return (
		<div>
			<footer className='footer' ref={value.contactSection}>
				<div className='container'>
					<div className='footer-wrapper'>
						<motion.div
							className='fast-reg-wrapper'
							initial={{ opacity: 0, x: -150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.7 }}
						>
							<FastReg />
						</motion.div>
						<motion.div
							className='contacts-wrapper'
							initial={{ opacity: 0, x: 150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.7 }}
						>
							<Contacts />
						</motion.div>
					</div>
				</div>
			</footer>
		</div>
	)
}
