import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './routes/router'
import AuthProviders from './providers/AuthProviders'
import 'react-toastify/dist/ReactToastify.css';
import { Slide, ToastContainer } from 'react-toastify'
import { HelmetProvider } from 'react-helmet-async'


createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <StrictMode>
      <AuthProviders>
        <RouterProvider router={router}></RouterProvider>
        <ToastContainer
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Slide}
        />
      </AuthProviders>
    </StrictMode>,
  </HelmetProvider>
)
