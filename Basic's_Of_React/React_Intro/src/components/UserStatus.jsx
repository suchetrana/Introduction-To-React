import React from "react";
// import AdminPanel from "./AdminPanel";
// import LoginForm from "./LoginForm";
// If AdminPanel and LoginForm have async imports, you could later add lazy loading via:
const AdminPanel = React.lazy(() => import("./AdminPanel"));
const LoginForm = React.lazy(() => import("./LoginForm"));

export default function UserStatus() {
  const isLoggedIn = false;
  return <div>{isLoggedIn ? <AdminPanel /> : <LoginForm />}</div>;
}
