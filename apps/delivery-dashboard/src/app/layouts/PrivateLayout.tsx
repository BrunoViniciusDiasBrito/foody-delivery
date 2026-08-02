import { Outlet } from 'react-router';
import { Sidebar } from '../../widgets/sidebar';
import { Layout } from './Layout';

export function PrivateLayout () {
  return (
    <Layout>
      <Sidebar />
      <Outlet />
    </Layout>
  )
}