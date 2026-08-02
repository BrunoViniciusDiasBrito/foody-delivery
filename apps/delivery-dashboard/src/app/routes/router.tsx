import { createBrowserRouter } from 'react-router';
import { RootLayout } from '../layouts';
import { PRIVATE, PUBLIC } from './constants';
import { NotFound } from './NotFound';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      ...PUBLIC,
      ...PRIVATE,
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
])