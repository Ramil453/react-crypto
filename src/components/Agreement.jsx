import React, { useContext, useState } from 'react'
import Context from '../Context'
import { motion } from 'framer-motion';

export default function Agreement() {
	const value = useContext(Context)

	const [rangeValue, setRangeValue] = useState(15000);
	const [rangeValue2, setRangeValue2] = useState(30);

	const handleSubmit = e => {
		setRangeValue(Number(e.target.value))
	}

	const handleSubmit2 = e => {
		setRangeValue2(Number(e.target.value))
	}

	const checkSum = e => {
		if (e.target.value <= 30000 && e.target.value >= 0) {
			setRangeValue(Number(e.target.value))
		}
	}

	const checkTerm = e => {
		if (e.target.value <= 60 && e.target.value >= 0) {
			setRangeValue2(Number(e.target.value))
		}
	}

	return (
		<div>
			<div className='container'>
				<section className='agreement-section' ref={value.agreeSection}>
					<motion.div
						className='agreement-info'
						initial={{ opacity: 0, x: -150 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7 }}
					>
						<div className='company-name'>Active Capital</div>
						<div className='agreement-text'>
							Наша компания предлагает уникальную в своем роде платформу (Active
							Capital), позволяющую получать достойный доход в долгосрочной
							перспективе от личных вложений каждому инвестору. Одной из главных
							целей нашей деятельности является предоставление возможности своим
							клиентам получать стабильную пассивную прибыль на безопасных
							условиях.
						</div>
						<button className='agreement-btn'>Читать полностью</button>
						<div className='agreement-section-block'>
							<div className='agreement-file'>
								<img
									src='/images/pdf-icon.png'
									alt=''
									width={'58px'}
									height={'58px'}
									className='agreement-pdf-img'
								/>
								<div className='agreement-download-button'>Соглашение</div>
							</div>
							<img
								src='/images/chel.png'
								alt=''
								width={'314px'}
								height={'273px'}
								className='agreement-file-img'
							/>
						</div>
					</motion.div>
					<motion.div
						className='agreement-calculate'
						initial={{ opacity: 0, x: 150 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.7 }}
					>
						<div className='calculate-title'>Калькулятор доходности</div>
						<div className='range-inputs'>
							<div className='range-input-wrapper'>
								<label className='label-text'>Срок размещения, месяцев</label>
								<input
									type='number'
									placeholder={rangeValue2}
									value={rangeValue2}
									className='input-counter'
									onChange={checkTerm}
								/>
								<input
									type='range'
									min={0}
									max={60}
									className='range-input'
									onChange={handleSubmit2}
								/>
							</div>
							<div className='range-input-wrapper'>
								<label className='label-text'>Сумма инвестиций, $</label>
								<input
									type='number'
									placeholder={rangeValue}
									value={rangeValue}
									className='input-counter'
									onChange={checkSum}
								/>

								<input
									type='range'
									min={0}
									max={30000}
									className='range-input'
									onChange={handleSubmit}
								/>
							</div>
						</div>

						<div className='calculate-result'>
							<div className='result'>{rangeValue * rangeValue2} $</div>
							<div className='calculate-result-text'>
								Ваш доход на основе введенных вами данных
							</div>
						</div>
						<div className='registration-block' onClick={value.showRegister}>
							Регистрация в системе
						</div>
					</motion.div>
				</section>
			</div>
		</div>
	)
}
