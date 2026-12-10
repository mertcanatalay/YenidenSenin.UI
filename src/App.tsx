import { ToastContainer } from 'react-toastify'
import AppRoute from './app/routes/AppRoute'

function App() {
  return (<>
    <ToastContainer position="top-right" autoClose={3000} />

    <AppRoute />

  </>)
}

export default App
