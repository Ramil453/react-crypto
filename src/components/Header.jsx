import React from 'react'
import '../styles/Header.css'
import { useContext } from 'react'
import Context from '../Context'
import { motion } from 'framer-motion'

export default function Header() {
	const value = useContext(Context)
  return (
		<div>
			<motion.header
				className='header'
				initial={{ opacity: 0, y: -50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7 }}
			>
				<div className='container'>
					<nav className='nav-list'>
						<ul className='ul-list'>
							<div className='left-side'>
								<li className='list logo'>Active Capital</li>
							</div>
							<div className='middle-side'>
								<li className='list' onClick={value.mainScroll}>
									Главная
								</li>
								<li className='list' onClick={value.agreeScroll}>
									Соглашение
								</li>
								<li className='list' onClick={value.contactScroll}>
									Контакты
								</li>
							</div>
							<div className='right-side'>
								<li className='list'>
									<button className='auth-btn' onClick={value.showLog}>
										Войти
									</button>
								</li>
								<li className='list'>
									<button className='auth-btn' onClick={value.showRegister}>
										Регистрация
									</button>
								</li>
							</div>
						</ul>
					</nav>
				</div>
			</motion.header>
		</div>
	)
}
