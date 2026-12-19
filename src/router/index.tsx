import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { MyDataPage } from '../pages/MyDataPage';
import { MyPetsPage } from '../pages/MyPetsPage';
import { ReportPage } from '../pages/ReportPage';
import { EditPetPage } from '../pages/EditPetPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/me', element: <MyDataPage /> },
      { path: '/my-pets', element: <MyPetsPage /> },
      { path: '/report', element: <ReportPage /> },
      { path: '/edit-pet/:id', element: <EditPetPage /> },
    ],
  },
]);
