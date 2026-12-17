import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'





const PageContent = () => {
  return (
    <div className='h-[90vh] bg-blue-600 flex'>
        <Leftcontent/>
        <Rightcontent/>
    </div>
  )
}

export default PageContent