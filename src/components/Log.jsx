import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export default function Log() {
	const navigate = useNavigate()
	const {
		register,
		formState: { errors },
		handleSubmit,
	} = useForm({ mode: 'onBlur' })

	const onSubmit = data => {
		const userInfo = localStorage.getItem('user')
		const userObject = JSON.parse(userInfo);
		if (userObject?.userName === data?.userName && userObject?.userPassword === data?.userPassword) {
			navigate('/account')
		} else {
			alert('Такого пользователя не существует')
		}
	}


	return (
		<div>
			<div className='fast-reg-block'>
				<div className='reg-block-title'>Вход в аккаунт</div>
				<form onSubmit={handleSubmit(onSubmit)}>
					<input
						type='text'
						placeholder='Имя'
						className='reg-block-input'
						{...register('userName', {
							required: true,
							minLength: { value: 2, message: 'Введите полное имя' },
						})}
						style={{ border: errors?.userName && '1px solid red' }}
					/>

					<input
						type='password'
						placeholder='Пароль'
						className='reg-block-input'
						{...register('userPassword', {
							required: true,
							minLength: { value: 5, message: '' },
						})}
						style={{ border: errors?.userPassword && '1px solid red' }}
					/>

					<button type='submit' className='reg-block-btn'>
						Войти
					</button>
				</form>
			</div>
		</div>
	)
}
