import React from 'react'
import '../styles/SideBar.css'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function SideBar(props) {
	const userInfo = localStorage.getItem('user')
	const userObject = JSON.parse(userInfo)
	return (
		<div>
			<motion.div
				className='sidebar'
				initial={{ opacity: 0, x: -150 }}
				whileInView={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.7 }}
			>
				<img src='/images/user.png' alt='' className='user-img' />
				<div className='user-name'>{userObject?.userName}</div>
				<div className='user-email-wrapper'>
					<img
						src='/images/mail.png'
						alt=''
						className='email-icon'
						width={'20px'}
						height={'20px'}
					/>
					<div className='user-email'>{userObject?.userEmail}</div>
				</div>
				<div className='user-balance-wrapper'>
					<div className='balance-text'>Баланс счета</div>
					<div className='balance'>0 $</div>
				</div>
				<div className='top-up-balance'>Пополнить баланс</div>
				<nav className='nav-bar'>
					<ul className='sidebar-list'>
						<Link to='/account'>
							<li className='sidebar-li'>
								<img src={props.home} alt='' className='sidebar-page-icon' />
								<div className='sidebar-page-title'>
									<span style={{ color: props.colorRed }}>Аккаунт</span>
								</div>
							</li>
						</Link>

						<Link to='/'>
							<li className='sidebar-li'>
								<img src={props.exit} alt='' className='sidebar-page-icon' />
								<div className='sidebar-page-title'>
									<span style={{ color: props.colorWhite }}>Выход</span>
								</div>
							</li>
						</Link>
					</ul>
				</nav>
			</motion.div>
		</div>
	)
}
