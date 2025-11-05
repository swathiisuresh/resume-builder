
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Landingpage from './Pages/Landingpage'
import Resumegenerator from './Pages/Resumegenerator'
import Forms from './Pages/Forms'
import History from './Pages/History'
import Pnf from './Pages/Pnf'

import { Route, Routes } from 'react-router-dom'
function App() {

  return (
    <>
     <Header/>
     <Routes>
        <Route path='' element={<Landingpage/>}/> 
        <Route path='/resume-generator' element={<Resumegenerator/>}/> 
        <Route path='/form' element={<Forms/>}/> 
        <Route path='/history' element={<History/>}/> 
        <Route path='/*' element={<Pnf/>}/> 
     </Routes>
     <Footer/>
    </>
  )
}

export default App
