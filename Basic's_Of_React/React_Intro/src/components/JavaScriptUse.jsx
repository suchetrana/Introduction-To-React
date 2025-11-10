import React from 'react'
// import  './JavaScriptCSS.css'
const user = {
  name: 'McLaren',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};
export default function JavaScriptUse() {
  return (
    <div>
      <h1>{user.name}</h1>
      <img className='Hedy'
      src={user.imageUrl} 
      alt={"This is image of" + user.imageUrl} />
    </div>
  )
}
