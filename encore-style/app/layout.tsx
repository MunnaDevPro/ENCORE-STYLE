import '@/app/globals.css';
import type { Metadata } from 'next';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';
import FloatingCart from '@/components/FloatingCart';
import Toast from '@/components/Toast';
import AdminFab from '@/components/AdminFab';

export const metadata: Metadata = {
  title: 'ENCORE STYLE | Premium Fashion',
  description: 'Premium fashion for the modern generation — by MD. Tayful Islam',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartSidebar />
          <FloatingCart />
          <Toast />
          <AdminFab />
        </CartProvider>
      </body>
    </html>
  );
}
