import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Issuance } from './pages/IssuancePage'
import { Verification } from './pages/VerificationPage'

function App() {

  return (
    <BrowserRouter>
      <div className='flex flex-col items-center h-screen bg-gray-50'>
        <h1 className='text-2xl font-semibold text-gray-600 mb-1 mt-40'>Kube Credential</h1>
        <nav className='space-x-2 text-lg mb-5'>
          <Link 
            to='/issue' 
            className='border border-gray-100 px-2 py-1 bg-white text-blue-500 rounded-md hover:bg-gray-200 hover:text-blue-800'
          >
            Issue
          </Link>
          <Link 
            to='/verify' 
            className='border border-gray-100 px-2 py-1 bg-white text-blue-500 rounded-md hover:bg-gray-200 hover:text-blue-800'
          >
            Verify
          </Link>
        </nav>
      
      
        <Routes>
          <Route path='/issue' element={<Issuance />} ></Route>
          <Route path='/verify' element={<Verification />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
