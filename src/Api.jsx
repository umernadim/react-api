import React, { useEffect } from 'react'

const Api = () => {

    const [isIncrement, setIncrement] = useState(0)

    const incrementHandler =()=>{
        setIncrement(isIncrement+1)
    }

    useEffect(()=>{
        console.log('increment: ' isIncrement)
    })

  return (
    <>
    <button>click</button>
    </>
  )
}

export default Api