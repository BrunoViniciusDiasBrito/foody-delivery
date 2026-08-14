import { Outlet } from 'react-router';
import { Sidebar } from '../../widgets/sidebar';
import { Layout } from './Layout';
import { ToastContainer } from 'react-toastify';

export function PrivateLayout () {
  return (
    <Layout>
      <Sidebar />
      <Outlet />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Layout>
  )
}