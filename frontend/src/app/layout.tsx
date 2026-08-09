import type { Metadata } from 'next'
import { Inter, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { Toaster } from 'react-hot-toast'
import Layout from '@/components/layout/Layout'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' })

export const metadata: Metadata = {
  title: 'AI Prompt2CV Builder - Create Professional Resumes',
  description: 'Build professional, ATS-friendly resumes with AI assistance. Create, edit, and export your CV in minutes.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sourceSerif.variable} ${inter.className}`}>
        <AuthProvider>
          <Layout>
            {children}
          </Layout>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1c1a15',
                color: '#f4f1ea',
                border: '1px solid #413d34',
                borderRadius: '8px',
                fontSize: '14px',
              },
              success: {
                iconTheme: {
                  primary: '#b8492b',
                  secondary: '#f4f1ea',
                },
              },
              error: {
                iconTheme: {
                  primary: '#b8492b',
                  secondary: '#f4f1ea',
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  )
}
