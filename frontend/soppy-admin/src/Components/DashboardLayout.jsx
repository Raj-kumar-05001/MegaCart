
import React, { useEffect, useState } from 'react'
import './DashboardLayout.css'
import { NavLink } from 'react-router-dom'
import {
  MdDashboard,
  MdInventory2,
  MdShoppingBag,
  MdPeople,
  MdContacts,
  MdViewCarousel,
  MdNotifications,
  MdLogout,
  MdMenu,
  MdClose
} from 'react-icons/md'
import { FaUserCircle } from 'react-icons/fa'
import axios from 'axios'

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [timmer,setTimmer] = useState(3000)

//  useEffect(()=>{
//  const resetTimmer = async()=>{
//   setTimmer(3000)
// try {
//       const res = await axios.get(`${import.meta.env.VITE_API}/api/user/refresh`,{
//     headers:{
//       'Authorization':sessionStorage.getItem('token')
//     }
//   })
//   sessionStorage.setItem('token',res.data.token)
// }catch(error){
//   console.log(error);
  
// }
// }

//   window.addEventListener('mousemove',resetTimmer)
//   window.addEventListener('click',resetTimmer)
//   window.addEventListener('keydown',resetTimmer)
//   const timer = setInterval(()=>{
//     setTimmer((p)=>{
//       if(p<=1){
//       sessionStorage.removeItem('token')
//       window.location.href='/'
//       return 0
//       }
//       return p-1
//     })
//   },1000)



//   return ()=>{
//   clearInterval(timer)
//   window.removeEventListener('mousemove',resetTimmer)
//   window.removeEventListener('click',resetTimmer)
//   window.removeEventListener('keyDown',resetTimmer)
//  }
//  },[])
 
  

  const handleLogout = async() => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API}/api/user/logout`,{
        headers:{
          'Authorization':localStorage.getItem('token')
        }
      })
      console.log(res);
      if(res.data.success){
        localStorage.removeItem('token')
        window.location.href = '/'
      }
    } catch (error) {
      console.log(error);
      
    }
  }
  let time = Math.floor(timmer/10)
  let min = Math.floor(time/60)
  let sec = timmer%60
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <MdDashboard /> },
    { name: 'Products', path: '/products', icon: <MdInventory2 /> },
    { name: 'Orders', path: '/orders', icon: <MdShoppingBag /> },
    { name: 'Users', path: '/user', icon: <MdPeople /> },
    { name: 'Category', path: '/category', icon: <MdInventory2 /> },
    { name: 'Home Banners', path: '/banners', icon: <MdViewCarousel /> },
    { name: 'Notifications', path: '/notifications', icon: <MdNotifications /> }
  ]

  return (
    <div className="dashboardLayout-outer">

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`dashboardLayout-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-top">
          <div className="sidebar-logo">
            <div className="logo-icon">A</div>
            <h1>Admin<span>Panel</span></h1>
          </div>

          <button
            className="sidebar-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <MdClose />
          </button>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MAIN MENU</p>

          <ul>
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `navLink ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-bottom">
          <button onClick={handleLogout}>
            <MdLogout />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      <main className="dashboardLayout-main">

        <header className="dashboardLayout-header">

          <div className="header-first">
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <MdMenu />
            </button>

            <div>
              <h1>Welcome Back, Admin!</h1>
              <p>Here's what's happening with your store today.</p>
            </div>
            
          </div>
          <div className="dashboardLayoutAdmin">
            

        {/* <p>Time Remaining:{min}:{String(sec).padStart(2,0)}</p> */}
            <div className="admin-avatar">
              
              <FaUserCircle />
            </div>

            <div className="admin-info">
              <span className="admin-name">Administrator</span>
              <span className="admin-role">Super Admin</span>
            </div>
          </div>

        </header>

        <section className="dashboardLayout-content">
          {children}
        </section>

      </main>

    </div>
  )
}

export default DashboardLayout
