import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayOut from './LayOut/MainLayOut.jsx';
import Home from './Components/Home/Home.jsx';
import AddPlants from './Components/AddPlants.jsx';
import AllPlants from './Components/AllPlants.jsx';
import MyPlants from './Components/MyPlants.jsx';
import Signin from './Components/Login/Signin.jsx';
import Signup from './Components/Login/Signup.jsx';
import AuthProvider from './Components/AuthContext/AuthProvider.jsx';
import PlantsDetails from './Components/PlantsDetails.jsx';
import UpdatePlants from './Components/UpdatePlants.jsx';
import { HelmetProvider } from 'react-helmet-async';
import Error from './Components/Error.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayOut,
    children: [
      {
        index:true,
        Component: Home
      },
      {
        path:'/addPlants',
        Component: AddPlants
      },
      {
        path: '/allPlants',
        loader: () => fetch('https://mango-server1.vercel.app/plants'),
        Component: AllPlants
      },
      {
        path:'/myPlants',
        Component: MyPlants
      },
      {
        path: '/login',
        Component: Signin
      },
      {
        path: '/register',
        Component: Signup
      },
      {
        path:'/details/:id',
        loader: ({params}) => fetch(`https://mango-server1.vercel.app/plants/${params.id}`),
        Component: PlantsDetails
      },
      {
        path:'/update/:id',
        loader: ({params}) => fetch(`https://mango-server1.vercel.app/plants/${params.id}`),
        Component: UpdatePlants
      },
      {
        path:'/*',
        Component: Error
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    </HelmetProvider>
  </StrictMode>,
)
