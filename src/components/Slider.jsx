import React from 'react'

const Slider = (props) => {
console.log(props.data)

  return (
    <div>
    { props.data.map((val,i)=> {
      return(
        <div>
          <img src={val.images} alt="" />
          <p>{val.brand}</p>
        </div>
      )
    })}
    </div>
  )
}

export default Slider
