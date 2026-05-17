// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom'
// import { store } from './app/store.js'
// import { Provider } from 'react-redux'
// import { ClerkProvider } from '@clerk/react'
// // import { ClerkProvider } from '@clerk/clerk-react'
// import { StrictMode } from 'react'

// // Import your Publishable Key
// const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// if (!PUBLISHABLE_KEY) {
//     throw new Error('Missing Publishable Key')
// }
// // if (!PUBLISHABLE_KEY) {
// //     console.warn("Missing Publishable Key");
// //   }

// createRoot(document.getElementById('root')).render(
//     <BrowserRouter>
//     <StrictMode>
    
//     <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    
//             <Provider store={store}>
//                 <App />
//             </Provider>
//     </ClerkProvider>
//     </StrictMode>
//     </BrowserRouter>,
// )


// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom'
// import { store } from './app/store.js'
// import { Provider } from 'react-redux'
// import { ClerkProvider } from '@clerk/clerk-react'
// import { StrictMode } from 'react'

// // Import your Publishable Key
// const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// if (!PUBLISHABLE_KEY) {
//     throw new Error('Missing Publishable Key')
// }

// createRoot(document.getElementById('root')).render(
//     <StrictMode>
//         {PUBLISHABLE_KEY ? (
//             <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
//                 <Provider store={store}>
//                     <BrowserRouter>
//                         <App />
//                     </BrowserRouter>
//                 </Provider>
//             </ClerkProvider>
//         ) : (
//             <div>Missing Clerk Key - Check .env</div>
//         )}
//     </StrictMode>
// )

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { store } from './app/store.js'
import { Provider } from 'react-redux'
import { ClerkProvider } from '@clerk/clerk-react'
import { StrictMode } from 'react'

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
    throw new Error('Missing Publishable Key')
}

createRoot(document.getElementById('root')).render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <BrowserRouter>
            <StrictMode>
                <Provider store={store}>
                    <App />
                </Provider>
            </StrictMode>
        </BrowserRouter>
    </ClerkProvider>,
)