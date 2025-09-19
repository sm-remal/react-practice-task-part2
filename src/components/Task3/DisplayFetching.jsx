import React from 'react'
import './DisplayFetching.css'

const DisplayFetching = ({singleData}) => {
  return (
    <div className='display-fetching-container'>
        <h2>Name : {singleData.name}</h2>
        <h3>Company Name : {singleData.company.name}</h3>
        <p>City : {singleData.address.city}</p>
    </div>
  )
}

export default DisplayFetching