/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Form from './components/Form.jsx'
import Cart from './components/Cart.jsx'
import {api,api_key} from './api/api.jsx'
const App = () => {
  const [data,setData]=useState({});
  const [country,setCountty]=useState("Mandalay")
  const fetchingData=async(country_name)=>{
      if(country_name!==undefined)
    {
    setCountty(country_name)
    }
    try {
      const res=await api.get(`/weather?q=${country}&appid=${api_key}`)
    setData(res.data)
    } catch (error) {
      console.log("error");
      
    }
  }
  useEffect(()=>{
    fetchingData();
  },[])
  return (
    <div className='w-full min-vh-100 d-flex justify-content-center align-items-center' >
      <div >
      <Form fetchingData={fetchingData}/>
      <Cart data={data}/>
      </div>
    </div>
  )
}

export default App
