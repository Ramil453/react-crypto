import React, { useContext } from 'react'
import Context from '../Context'
import { motion } from 'framer-motion'

export default function MainContent() {

	const value = useContext(Context)
	
  return (
		<div>
			<div className='background-image' ref={value.mainSection}>
				<div className='container'>
					<motion.div
						className='main-content-elements'
						initial={{ opacity: 0, x: -200 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7 }}
					>
						<h1 className='main-content-title'>
							Прибыль 30 % в месяц на <br /> инвестициях
						</h1>
						<button className='main-content-btn' onClick={value.showRegister}>
							Регистрация
						</button>
					</motion.div>
				</div>
				<div
					className='btc-background-image'
				></div>
			</div>
		</div>
	)
}
