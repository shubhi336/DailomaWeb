import React from 'react';
import AppRoutes from './private/routes/AppRoutes';
import { ToastContainer, Bounce } from 'react-toastify';
import { AuthProvider } from './context/AuthContext';

function App() {

  return (
    <AuthProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <AppRoutes />
    </AuthProvider>

  )
}

export default App;

