import React from 'react'

export default function Contacts() {
	return (
		<div>
			<div className='contact-block'>
				<div className='contact-block-title'>
					Зарабатывайте 5 % на рекомендациях нашего проекта
				</div>
				<div className='contact-block-description'>
					При регистрации в течении часа вы получите на свой баланс
					дополнительный баланс
				</div>
				<div className='risk-wrapper'>
					<img src='/images/sheild.png' alt='' width={'41px'} height={'41px'} />{' '}
					<div className='risk-text'>Без риска потерь</div>
				</div>
				<div className='connection-with-us'>
					<div className='connection-title'>Связаться с нами:</div>
					<div className='connection-email'>activecapital@list.ru</div>
					<div className='connection-socials'>
						<div className='social'>
							<img
								src='/images/whatsapp.png'
								alt=''
								width={'40px'}
								height={'40px'}
								className='whatsapp-icon'
							/>
							<div className='social-info'>+7 708 838 69 58</div>
						</div>
						<div className='social'>
							<img src='/images/tg.png' alt='' width={'40px'} height={'40px'} className='tg-icon'/>
							<div className='social-info'>@Active_capital</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
