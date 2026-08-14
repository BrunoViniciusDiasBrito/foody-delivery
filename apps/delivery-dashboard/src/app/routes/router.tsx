import { createBrowserRouter } from 'react-router';
import { RootLayout } from '../layouts';
import { PRIVATE, PUBLIC } from './constants';
import { NotFound } from './NotFound';
import { NotAuthorized } from './NotAuthorized';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      ...PUBLIC,
      ...PRIVATE,
      {
        path: "/403",
        element: <NotAuthorized />
      },
      {
        path: '*',
        element: <NotFound />,
      }
    ]
  }
])