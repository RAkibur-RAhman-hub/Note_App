import React, {useState} from 'react'

const Count = () => {
  const [count, setCount] = useState(0);
  function increaseCount() {
    setCount(count + 1);
  }
  function decreaseCount() {
    setCount(count - 1);
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen gap-4'>
      <h1 className='text-6xl font-bold'>{count}</h1>
      <div className='flex flex-row gap-4'>
        <button className='bg-gray-400 h-15 w-50 rounded-full font-bold text-2xl' onClick={increaseCount}>
          Increase
        </button>
        <button className='bg-gray-400 h-15 w-50 rounded-full font-bold text-2xl' onClick={decreaseCount}>
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Count
