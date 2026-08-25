import { useState } from 'react';

type PasswordType = 'password' | 'confirmPassword';

export const useTogglePassword = (initialValue: Partial<Record<PasswordType, boolean>>) => {
	const [showPassword, setShowPassword] = useState(initialValue);

	const togglePassword = (name: PasswordType) => {
		setShowPassword((prev) => ({
			...prev,
			[name]: !prev[name],
		}));
	};

	return { showPassword, togglePassword };
};
