import Header from '../components/Header'
import Main from '../components/Main'
import Footer from '../components/Footer'
import FastReg from '../components/Reg'
import Log from '../components/Log'
import Context from '../Context'
import { useRef, useState } from 'react'
import React from 'react'

export default function MainPage() {
	const [isVisible, setIsVisible] = useState(false)
	const [isLogVisible, setIsLogVisible] = useState(false)
	const agreeSection = useRef()
	const contactSection = useRef()
	const mainSection = useRef()

	const agreeScroll = () => {
		agreeSection.current?.scrollIntoView({ behavior: 'smooth' })
	}

	const contactScroll = () => {
		contactSection.current?.scrollIntoView({ behavior: 'smooth' })
	}

	const mainScroll = () => {
		mainSection.current?.scrollIntoView({ behavior: 'smooth' })
	}

	const showRegister = () => {
		setIsVisible(true)
	}

	const hideRegister = () => {
		setIsVisible(false)
	}

	const showLog = () => {
		setIsLogVisible(true)
	}

	const hideLog = () => {
		setIsLogVisible(false)
	}

	const value = {
		showRegister,
		showLog,
		agreeSection,
		agreeScroll,
		contactSection,
		contactScroll,
		mainSection,
		mainScroll,
	}

	return (
		<>
			<div
				className='register-window-background'
				style={{ display: isVisible ? 'block' : 'none' }}
			>
				<div className='register-window'>
					<div className='cross' onClick={hideRegister}>
						&times;
					</div>
					<FastReg />
				</div>
			</div>

			<div
				className='register-window-background'
				style={{ display: isLogVisible ? 'block' : 'none' }}
			>
				<div className='register-window'>
					<div className='cross' onClick={hideLog}>
						&times;
					</div>
					<Log />
				</div>
			</div>
			<Context.Provider value={value}>
				<Header />
				<Main />
				<Footer />
			</Context.Provider>
		</>
	)
}
