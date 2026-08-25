export const checkPasswordStrength = (password: string) => [
	{ text: '1 letra mayúscula', check: /[A-Z]/.test(password) },
	{ text: '8 caracteres', check: password.length >= 8 },
	{ text: 'Letras y números', check: /[A-Za-z]/.test(password) && /\d/.test(password) },
];
