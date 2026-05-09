import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { DashboardProvider } from './context/DashboardContext.jsx'
import { AppRoutes } from './routes/AppRoutes.jsx'

function App() {
  return (
    <BrowserRouter>
      <DashboardProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'rgba(8, 15, 32, 0.92)',
              color: '#f8fafc',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 20px 50px rgba(2, 8, 23, 0.32)',
            },
            success: {
              iconTheme: {
                primary: '#14b8a6',
                secondary: '#f8fafc',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#f8fafc',
              },
            },
          }}
        />
      </DashboardProvider>
    </BrowserRouter>
  )
}

export default App
