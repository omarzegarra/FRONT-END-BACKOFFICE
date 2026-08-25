export const resizeImageForPreview = (file: File, maxWidth = 200): Promise<string> => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		const reader = new FileReader();

		reader.onload = (e) => {
			img.onload = () => {
				const scale = maxWidth / img.width;
				const canvas = document.createElement('canvas');
				canvas.width = maxWidth;
				canvas.height = img.height * scale;

				const ctx = canvas.getContext('2d');
				if (!ctx) return reject('Canvas context no disponible');

				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				const dataUrl = canvas.toDataURL('image/jpeg', 0.7); 
				resolve(dataUrl);
			};
			img.src = e.target?.result as string;
		};

		reader.readAsDataURL(file);
	});
};
