import React from 'react'

const Child = React.memo(() => {
    console.log('Child rendered');
    
  return (
    <div>Child</div>
  )
})

export default Child