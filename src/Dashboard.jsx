import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from './Card'

const Dashboard = () => {
    const [productsState, setproductsState]= useState([])

    async function fetchData(){
        const response= await axios.get("https://674e84f1635bad45618eebc1.mockapi.io/api/v1/zeptoproducts")
        console.log(response.data);
        setproductsState(response.data)
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div>Dashboard
      <hr></hr>
      <div className='container d-flex flex-wrap mb-3'>
        {productsState.map((p,i)=>(
          <div key={i}>
            <div className='badge bg-secondary'>
              {p.category}
            </div>
          </div>
        ))}
      </div>
      <div className="container">
        <div className="row">
          {productsState.map((p,i)=>(
            <div className="col-12 col-md-6 col-lg-3" key={i}>
              <Card product={p}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard