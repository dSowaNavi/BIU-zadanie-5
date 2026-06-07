'use client';
import "./globals.css";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FilmProvider } from '../context/FilmContext'
import Notifications from '../components/Notifications'
import ThemeWrapper from '../components/ThemeWrapper'
import { ThemeProvider } from '../context/ThemeContext'
import Nav from '../components/Nav'

const navLinks = [
  {href: '/', label : "Home"}, 
  {href: '/filmy', label : "Films"},
  {href: '/filmy/dodaj', label: "Add Film"}
]



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  return (
    <html lang="en" >
      <body>
        <nav>
          {navLinks.map(({href,label})=> (
            <Link
              key = {href}
              href = {href}
              className = {pathname === href ? 'active' : ''}>
                {label}
              </Link>
          )
        )}
        </nav>
        <ThemeProvider>
        <ThemeWrapper>
        <FilmProvider>
        
        {children}
         <Nav />
        <Notifications />
        </FilmProvider>
        </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
