export function getSocketUrl() {
	const apiUrl = process.env.NEXT_PUBLIC_API_URL;
	let wsUrl = apiUrl.replace(/^http/, 'ws');

	if (!wsUrl.endsWith('/ws')) {
		wsUrl = wsUrl.replace(/\/$/, '');
		wsUrl += '/ws';
	}

	return wsUrl;
} 
