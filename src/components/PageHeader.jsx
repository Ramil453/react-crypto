import { motion } from 'framer-motion'
import React from 'react'

export default function PageHeader() {
  return (
		<div>
			<motion.div
				className='page-header'
				initial={{ opacity: 0, y: -50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7 }}
			>
				<a href='https://t.me/xbsbsygeje'>
					<div className='page-header-text red'>Чат в Telegram</div>
				</a>
				<a href='https://t.me/xbsbsygeje'>
					<div className='page-header-text grey'>Канал в Telegram</div>
				</a>
			</motion.div>
		</div>
	)
}
