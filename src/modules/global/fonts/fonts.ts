import localFont from 'next/font/local';

export const gotham = localFont({
  src: [
    {
      path: '../../../../public/fonts/Gotham-Book.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../../public/fonts/Gotham-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../../public/fonts/Gotham-Bold.otf',
      weight: '700',
      style: 'normal',
    },
  ]
})