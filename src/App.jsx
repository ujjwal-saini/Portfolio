import React from 'react'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import Landingpage from './component/landingpage'
import Main from './component/main'
import '../public/global.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Landingpage />} >
          <Route index element={<Main />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App