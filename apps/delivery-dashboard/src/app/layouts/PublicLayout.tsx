import { Outlet } from 'react-router';
import { Layout } from './Layout';
import { ToastContainer } from 'react-toastify';

export function PublicLayout () {
  return (
    <Layout>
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