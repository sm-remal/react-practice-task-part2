import React, { use } from 'react'
import './Fetching.css'
import DisplayFetching from './DisplayFetching'

const Fetching = ({loadData}) => {
    const userData = use(loadData)
  return (
    <div className='fetching-container'>
        <h2>User : {userData.length}</h2>
        {
            userData.map(singleData => <DisplayFetching key={singleData.id} singleData = {singleData}></DisplayFetching>)
        }
    </div>
  )
}

export default Fetching