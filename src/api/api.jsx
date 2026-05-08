import axios from 'axios';

export const api=axios.create({
    baseURL:"https://api.openweathermap.org/data/2.5"
})
export const api_key='79c7647840e8a1a768788a0476264f2f'