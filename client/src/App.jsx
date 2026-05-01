import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"
import { Toaster } from "react-hot-toast"

import { useEffect } from "react"
import { fetchCsrfToken } from "./services/api"

import { HelmetProvider } from "react-helmet-async"

function App() {
  useEffect(() => {
    fetchCsrfToken();
  }, []);

  return (
    <HelmetProvider>
      <AuthProvider>
        <InterviewProvider>
          <RouterProvider router={router} />
          <Toaster position="bottom-right" toastOptions={{
            style: {
              background: 'rgba(30, 37, 53, 0.8)',
              color: '#fff',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }
          }} />
        </InterviewProvider>
      </AuthProvider>
    </HelmetProvider>
  )
}


export default App
