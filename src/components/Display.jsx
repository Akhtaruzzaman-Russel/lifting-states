import React from 'react'

const Display = ({count}) => {
  return (
    <div className='max-w-sm mx-auto bg-amber-400 text-black text-center py-28 shadow-sm border px-8'>
        
        <h2 className='text-xl font-bold mb-4'> Display</h2>
        <p className='text-xl font-medium mb-8'>Count: {count}</p>
       
    
    </div>
  )
}

export default Display 