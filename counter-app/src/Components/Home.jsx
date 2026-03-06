import React from 'react'
import { useState } from 'react'

export const Home = () => {
    const [count, setCount] = useState(0)

    let inc = () => {
        if(count < 10){
            setCount(count + 1)
        }
    }
    let dec = () => {
        if(count > 0){
            setCount(count - 1)
        }
    }


    let reset=()=>{
        setCount(0)
    }
  return (
    <>
      <div className="h-screen bg-green-300 flex items-center justify-center">
        
        <div className="bg-white shadow-lg rounded-xl w-100 p-8 text-center border">
          
          <h1 className="text-4xl font-bold mb-10 text-gray-700">
            Counter App
          </h1>

          <div className="flex items-center justify-center gap-8">
            <button className="bg-red-500 hover:bg-red-600 text-white w-14 h-14 text-3xl rounded-lg shadow" onClick={inc}>
              +
            </button>

            <p className="text-6xl font-bold text-gray-800">{count}</p>

            <button className="bg-blue-500 hover:bg-blue-600 text-white w-14 h-14 text-3xl rounded-lg shadow" onClick={dec}>
              -
            </button>
          </div>

          {/* Center the Reset button */}
          <div className="mt-6 flex justify-center">
            <button
              className="bg-gray-500 hover:bg-gray-600 text-white w-20 h-14 text-xl rounded-lg shadow font-semibold" onClick={reset}
            >
              Reset
            </button>
          </div>

        </div>

      </div>
    </>
  )
}