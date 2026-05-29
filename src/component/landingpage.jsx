import React from 'react'
import { Outlet } from 'react-router-dom'
import AppNavbar from './navbar'

function Landingpage() {
  return (
    <div className='row'>
      <div className='col-md-12'>
        <AppNavbar />
      </div>
      <div className='col-md-12'>
        <Outlet />
      </div>


    </div>
  )
}

export default Landingpage
