import { Outlet } from 'react-router';
import { Layout } from './Layout';

export function PublicLayout () {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}