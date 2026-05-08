import React, { useRef } from 'react'

const Form = ({fetchingData}) => {
  const searchKey=useRef('');
  return (
    <div className='d-flex'>
      <input type="text" ref={searchKey} className='form-control' placeholder='Enter city'/>
      <input type="button" value="search" onClick={()=>fetchingData(searchKey.current.value)} className='btn bg-dark text-white' />
    </div>
  )
}

export default Form
