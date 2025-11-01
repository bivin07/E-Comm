
import { Provider } from 'react-redux'
import './App.css'
 import Auth from './Pages/Auth'
import { store } from './redux/store'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import SellerDashboard from './Pages/SellerDashboard';
// import AdminDashboard from './Pages/Admin/Dashboard';
import AdminRoutes from './Routes/AdminRoutes';
import { Toaster } from 'react-hot-toast';
import SellerRoutes from './Routes/SellerRoutes';
// import Dashboard from './Pages/Dashboard';




function App() {


  return (
    <>

<Provider store={store}>

      <Router>
        <Routes>
          <Route path="/" element={<Auth />} />       

   
  <Route path='/admin/*' element={<AdminRoutes/>}/>  
    <Route path='/seller/*' element={<SellerRoutes/>}/> 
          
        </Routes>
      </Router>

      
</Provider>

 <Toaster position="top-right" reverseOrder={false} />

    </>
  )
}

export default App
