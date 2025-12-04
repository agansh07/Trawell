import React from 'react'
import { Handshake, UsersRound, HandHeart, Plane } from 'lucide-react'; // Added Plane icon
import { Link } from 'react-router-dom'; // Fixed import from 'react-router' to 'react-router-dom'


const Sidebar = ({isOpen}) => {

    const navigationItems = [
       {icon : Handshake , label : "Connections" ,path:"/connections"},
       {icon : Plane, label: "My Trips", path: "/trips"}, // New Trip Navigation
       {icon : UsersRound ,label: "Groups",path:"/groups"},
       {icon : HandHeart , label : "Requests" , path : "/requests"}
    ]

  return (
    <div className='sticky top-20 h-[calc(100vh-5rem)]'> 
        <nav className='mt-5'>
            {navigationItems.map((item , index) => (
                <div key={index} className='m-1'>
                   <Link to={item.path}> 
                    <button className='font-bold text-xl flex items-center hover:bg-gray-100 rounded-lg m-2 p-2 w-full text-left' >
                        <item.icon  className='mt-1 mx-2'/>
                        {isOpen && <span className=''>
                            {item.label}
                        </span>}
                    </button>
                    </Link>
                </div>
            ))}
        </nav>
    </div>
  )
}

export default Sidebar