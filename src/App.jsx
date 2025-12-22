import './App.css'
import './styles/Main.css'
import { Routes, Route } from 'react-router-dom'
import Account from './pages/Account'
import MainPage from './pages/MainPage'

function App() {
	
	return (
		<div className='App'>
			<Routes>
				<Route path='/' element={<MainPage/>} />
				<Route path='/account' element={<Account />} />
			</Routes>

		</div>
	)
}

export default App
