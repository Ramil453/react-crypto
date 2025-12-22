import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export default function FastReg() {
	const navigate = useNavigate()
	const {
		register,
		formState: { errors },
		handleSubmit,
		reset,
	} = useForm({ mode: 'onBlur' })

	const onSubmit = data => {
		localStorage.setItem('user', JSON.stringify(data));
		navigate('/account')
		reset();
	}

	return (
		<div>
			<div className='fast-reg-block'>
				<div className='reg-block-title'>Мгновенная регистрация</div>
				<div className='reg-block-description'>
					Вам достаточно 5 минут чтобы стать нашим клиентом
				</div>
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
					<input
						type='email'
						placeholder='Email'
						className='reg-block-input'
						{...register('userEmail', {
							required: true,
							minLength: { value: 8, message: 'Слишком короткий Email' },
						})}
						style={{ border: errors?.userEmail && '1px solid red' }}
					/>
					<button type='submit' className='reg-block-btn'>
						Стать клиентом
					</button>
				</form>
			</div>
		</div>
	)
}
