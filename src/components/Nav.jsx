import React from 'react'
import { Link } from 'react-router-dom'
import {SignUp, SignIn, SignedOut, SignOutButton} from '@clerk/clerk-react'

const Nav = () => {
  return (
    <div>
      {/* <h1>this is Nav page which has been show in all the pages...</h1> */}
     <ul>
      <li><Link to={'/'}>Home1</Link></li>
      <li><Link to={'/Signup'}>SignUp</Link></li>
      <li><Link to={'/Login'}>Login</Link></li>
      {/* <li><SignedOut/></li>
      //
      <SignOutButton/> */}
    </ul>
    </div>
  )
}

export default Nav
