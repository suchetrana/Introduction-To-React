import React from 'react'
const user = {
    name: "Suchet",
    age: "21",
    comapany: "Bloomberg"
}
export default function AdminPanel() {
  return (
    <div>
      <h1>Admin Page</h1>
        <p>My name is {user.name}, i am {user.age} old. Currently working at {user.comapany}</p>
    </div>
  )
}
