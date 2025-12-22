import React from 'react'
import MainContent from './MainContent'
import Agreement from './Agreement'
import CompanyInfo from './CompanyInfo'
import '../styles/Main.css'

export default function Main() {
  return (
		<div>
			<main className='main'>
				<MainContent />
				<Agreement />
				<CompanyInfo/>
			</main>
		</div>
	)
}
