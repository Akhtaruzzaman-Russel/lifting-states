import React, { useState } from 'react'
import Counter from './components/Counter'
import Display from './components/Display'

const App = () => {




    const [count , setCount] = useState(0)

    const handleIncreament =()=> {
        setCount(count +1)
    }
    const handleDecreament = () =>{
        if(count>0){
            setCount(count -1)
        }
    }

  return (
    <div className='h-screen flex items-center justify-center'>

      <div className='flex '>
                  <Counter count={count} handleIncreament={handleIncreament} handleDecreament={handleDecreament}/> 
                  <Display count={count}/>
      </div>


      
      </div>
  )
}

export default App 