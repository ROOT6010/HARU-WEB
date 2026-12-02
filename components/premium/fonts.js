import { Montserrat } from 'next/font/google';

// English labels and big display type: bold geometric sans.
export const display = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-sofa-display',
  display: 'swap'
});
