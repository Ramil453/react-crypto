import React from 'react'
import '../styles/Main.css'
import { motion } from 'framer-motion'


export default function CompanyInfo() {
  return (
		<div>
			<section className='company-info-section'>
				<div className='container'>
					<div className='company-info-title'>Active Capital - это</div>
					<div className='company-info-description'>
						Пока одни раздумывают о том, куда вложить свои деньги, кто-то
						активно инвестирует и срывает большой куш
					</div>
					<div className='company-info-cards'>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, x: -150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object.png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Мгновенные выплаты</div>
							<div className='card-description'>
								Регулярно появляются новые криптовалюты, которые могут стать
								объектом инвестиций
							</div>
						</motion.div>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, y: -100 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object (1).png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Удобный личный кабинет</div>
							<div className='card-description'>
								Регулярно появляются новые криптовалюты, которые могут стать
								объектом инвестиций
							</div>
						</motion.div>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, x: 150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object (2).png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Подходит новичкам</div>
							<div className='card-description'>
								Регулярно появляются новые криптовалюты, которые могут стать
								объектом инвестиций
							</div>
						</motion.div>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, x: -150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object (3).png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Офис</div>
							<div className='card-description'>
								Республика Казахстан г. Алматы ул. Сатпаева 30А/3 (30/8), Офис
								132 БЦ ТенгизТауерс <br /> Наши двери открыты с 9:00 - 20:00
								часов по времени Алматы
							</div>
						</motion.div>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, y: 150 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object (4).png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Контакты</div>
							<div className='card-description'>
								Ватсап +7708 838 69 58 Телеграмм @Active_capital
								activecapital@list.ru
							</div>
						</motion.div>
						<motion.div
							className='info-card'
							initial={{ opacity: 0, x: 150 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className='card-icon'>
								<img
									src='/images/Object (5).png'
									alt=''
									width={'30px'}
									height={'30px'}
								/>
							</div>
							<div className='card-title'>Онлайн чат</div>
							<div className='card-description'>
								Работает 7 дней в неделю с 9:00 - 20:00 часов по времени Алматы
							</div>
						</motion.div>
					</div>
				</div>
			</section>
		</div>
	)
}
