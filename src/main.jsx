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
        Component: AllPlants
      },
      {
        path:'/myPlants',
        Component: MyPlants
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
