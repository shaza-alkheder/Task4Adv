import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import axios from 'axios'
import { createBrowserRouter, RouterProvider, type LoaderFunctionArgs } from 'react-router-dom'
import AuthPage from './pages/Auth/AuthPage'
import LoginPage from './pages/Auth/LoginPage'
import SignUpPage from './pages/Auth/SignUpPage'
import Root from './pages/Root'
import ItemsPage from './pages/Items/ItemsPage'
import AddItemPage from './pages/Items/AddItemPage'
import EditItemPage from './pages/Items/EditItemPage'
import 'bootstrap/dist/css/bootstrap.min.css';
import ItemPage from './pages/Items/ItemPage'


const getItems = async () => {
  const response = await axios.get("https://dashboard-back-api.wasmer.app/api/items", {
    headers: {
      "Accept": "application/json",
      "Authorization": localStorage.getItem("token")
    }
  })
  return response.data


}
async function getItem({ params }: LoaderFunctionArgs) {
  // console.log("ID:", params.id)
  if (params.id) {
    const id: string = params.id
    const response = (await axios.get(`https://dashboard-back-api.wasmer.app/api/items/${id}`,
      {
        headers: {
          "Accept": "application/json",
          "Authorization": localStorage.getItem("token")
        }
      }
    )).data
    return response
  }


}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <AuthPage />,
    children: [
      {
        path: "",
        element: <LoginPage />
      },
      {
        path: "signUp",
        element: <SignUpPage />
      }

    ]

  },
  {
    path: "/dashboard",
    element: <Root />,
    children: [
      {
        path: "",
        element: <ItemsPage />,
        loader: getItems
      },
      {
        path: "items/add",
        element: <AddItemPage />,
      },
      {
        path: "items/edit/:id",
        element: <EditItemPage />,
        loader: getItem

      },
      {
        path: "items/details/:id",
        element: <ItemPage />,
        loader: getItem

      }

    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />

  </StrictMode>,
)
