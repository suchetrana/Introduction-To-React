import React from 'react'
import LoginForm from './LoginForm';
import AdminPanel from './AdminPanel';

// Method 1:
// // let content;
// // let isLoggedIn = true;
// // if (isLoggedIn) {
// //   content = <AdminPanel />;
// // } else {
// //   content = <LoginForm />;
// // }
// export default function Coditional() {
//   return (
//     <div>
//      {content}
//     </div>
//   )
// }

// Method 2:
let isLoggedIn = true;

export default function Coditional() {
  return (
    // <div>
    //   { isLoggedIn ?
    //   (
    //     <AdminPanel/>
    //   ):
    //   (
    //     <LoginForm/>
    //   )}
    // </div>
    <div>
        {isLoggedIn && < AdminPanel />}
    </div>
  )
}
