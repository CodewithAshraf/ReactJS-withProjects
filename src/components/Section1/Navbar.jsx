import React from 'react'
import {Search} from 'lucide-react'
import {UserRound,Handbag} from 'lucide-react'

const Navbar = () => {
  return (
    <div className='nav'>
        <div className='logo'>
            <h2>KAVEN</h2>
        </div>

        <div className="links">
            <ul>
                <li>Home</li>
                <li>Shop</li>
                <li>Collection</li>
                <li>Journal</li>
                <li>About</li>
               
            </ul>
        </div>
        <div className="icons flex gap-7">
            <Search/>
            <UserRound />
            <Handbag />
        </div>

    </div>
  )
}

export default Navbar