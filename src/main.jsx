import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import { ClerkProvider } from '@clerk/clerk-react'

createRoot(document.getElementById('root')).render(
  // <ClerkProvider publishableKey='pk_test_ZW5qb3llZC1hbGllbi00NjM2LmNsZXJrLmFjY291bnRzLmRldiQ'>
    <App />
  // </ClerkProvider>
)
