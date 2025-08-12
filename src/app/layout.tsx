// app/layout.tsx
import Footer from './common/Footer'
import Navbar from './common/Navbar'
import './globals.css'

export const metadata = {
  title: 'Nancy Diet Planner',
  description: 'Clinical Nutritionist & Dietitian',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  )
}
