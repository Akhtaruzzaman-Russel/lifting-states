import React, { useState } from 'react'

const Counter = ({count, handleIncreament, handleDecreament}) => {



  return (
    <div className='max-w-sm mx-auto text-center py-28 shadow-sm border px-8'>
        
        <h2 className='text-xl font-bold mb-4'> Counter App </h2>
        <p className='text-xl font-medium mb-8'>{count}</p>

        <div className='space-x-4'>
            <button onClick={handleIncreament} className='px-6 py-2 bg-blue-500 text-white rounded'> Increase(+)</button>
            <button onClick={handleDecreament} className='px-6 py-2 bg-red-500 text-white rounded'> Decrease(-)</button>
        </div>

    </div>
  )
}

export default Counter 