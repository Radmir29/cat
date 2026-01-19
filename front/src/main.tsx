
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './app/routes/router'
import { UserProvider } from './app/providers/UserProvider'
// import { CategoryProvider } from 'app/providers/CategoryProvider'


createRoot(document.getElementById('root')!).render(
  <UserProvider>
    {/* <CategoryProvider> */}
      <RouterProvider router={router} ></RouterProvider>
    {/* </CategoryProvider> */}
  </UserProvider>
)

