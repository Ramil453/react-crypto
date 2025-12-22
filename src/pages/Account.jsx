import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import SideBar from '../components/SideBar'
import PageHeader from '../components/PageHeader'
import { motion } from 'framer-motion'

export default function Account() {

	const navigate = useNavigate()
	
	useEffect(() => {
		const userInfo = localStorage.getItem('user')
		if(userInfo === null) {
			navigate('/')
		}
	})

	return (
		<div>
			<div className='page-wrapper'>
				<SideBar
					home='/images/home (1).png'
					dollar='/images/dollar-sign.png'
					card='/images/credit-card.png'
					users='/images/users.png'
					clipboard='/images/clipboard.png'
					settings='/images/settings.png'
					message='/images/message-circle.png'
					exit='/images/log-out.png'
					colorRed='#E93434'
				/>
				<div className='container'>
					<PageHeader />
					<motion.div
						className='balance-block'
						initial={{ opacity: 0, y: -100 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7 }}
					>
						<div className='page-text'>Ваш баланс</div>
						<div className='wallet-cards'>
							<div className='wallet-card'>
								<div className='card-top'>
									<div className='wallet-name'>PAYEER</div>
									<div className='wallet-balance'>
										Доступно на счете
										<div className='card-balance'>2500,00$</div>
									</div>
								</div>
								<div className='card-bottom'>
									<button className='red-btn'>Пополнить</button>
									<button className='transparent-btn'>Вывести</button>
								</div>
							</div>
							<div className='wallet-card'>
								<div className='card-top'>
									<div className='wallet-name'>ADVCASH</div>
									<div className='wallet-balance'>
										Доступно на счете
										<div className='card-balance'>2500,00$</div>
									</div>
								</div>
								<div className='card-bottom'>
									<button className='red-btn'>Пополнить</button>
									<button className='transparent-btn'>Вывести</button>
								</div>
							</div>
						</div>
					</motion.div>

					<motion.div
						className='statistic-block'
						initial={{ opacity: 0, y: 150 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7 }}
					>
						<div className='page-text'>Ваша статистика</div>
						<div className='statistic-card'>
							<div className='card-left-side'>
								<img
									src='/images/icon.png'
									alt=''
									width={'60px'}
									height={'60px'}
								/>
								<div className='card-text'>
									<div className='card-bold-text'>Инвестировано</div>
									<div className='card-light-text'>За все время</div>
								</div>
							</div>
							<div className='card-right-side'>
								<div className='static-card-balance'>15 250,32$</div>
							</div>
						</div>
						<div className='statistic-card'>
							<div className='card-left-side'>
								<img
									src='/images/icon (1).png'
									alt=''
									width={'60px'}
									height={'60px'}
								/>
								<div className='card-text'>
									<div className='card-bold-text'>Выплачено</div>
									<div className='card-light-text'>За все время</div>
								</div>
							</div>
							<div className='card-right-side'>
								<div className='static-card-balance'>15 250,32$</div>
							</div>
						</div>
						<div className='statistic-card'>
							<div className='card-left-side'>
								<img
									src='/images/icon (2).png'
									alt=''
									width={'60px'}
									height={'60px'}
								/>
								<div className='card-text'>
									<div className='card-bold-text'>Реферальный бонус</div>
									<div className='card-light-text'>За все время</div>
								</div>
							</div>
							<div className='card-right-side'>
								<div className='static-card-balance'>15 250,32$</div>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</div>
	)
}
