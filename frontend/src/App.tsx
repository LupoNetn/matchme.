import {createBrowserRouter,RouterProvider} from 'react-router'
import AppLayout from './components/AppLayout'
import Homepage from './pages/Homepage'
import NotFound from './components/NotFound'


const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
])

const App = () => {
  return (
   <>
    <div>
      <RouterProvider router={router} />
    </div>
   </>
  )
}

export default App
