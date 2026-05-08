/* eslint-disable jsx-a11y/alt-text */
import React from "react";
import { useEffect, useState } from 'react';
import Clock from 'react-clock';
import 'react-clock/dist/Clock.css';
const Cart = ({ data }) => {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);
if(JSON.stringify(data)!=='{}')
{
    return (
    <div className="d-flex flex-column align-items-center gap-2 mt-4">
      <Clock value={value} className='my-4' />
      <h2>{data.name}, {data.sys.country}</h2>
      <h1> <img src={`http://openweathermap.org//img/w/${data.weather[0].icon}.png`} /> {data.main.temp}°C</h1>
      <p>Situation: {data.weather[0].main}</p>
      <p>Humidity: {data.main.humidity}</p>
      <p>Visibility : {data.visibility/1000}km</p>
    </div>
  );}
  else{
    return(<h1 className="text-center">Loading....</h1>)
  }

};

export default Cart;
