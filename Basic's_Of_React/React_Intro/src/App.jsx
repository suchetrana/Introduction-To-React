import './App.css'
import MyComponent from './components/Mycomponent'
import MyButton from './components/MyButton'
import JavaScriptUse from './components/JavaScriptUse'
import Coditional from './components/Coditional'
import RendringList from './components/RendringList'
import FavoriteMovie from './components/FavoriteMovie'
import UserStatus from './components/UserStatus'
import FavLanguage from'./components/FavLanguage'




function App() {

  return (
    <>
      {/* <MyComponent></MyComponent>
      <a href="https://www.apple.com"> Apple </a>
      <MyButton className="mycomponet"></MyButton>
      <JavaScriptUse></JavaScriptUse> */}
      {/* <Coditional/> */}
      {/* <RendringList/> */}
      <FavoriteMovie movie={"EndGame"} year={2010}/>
      <UserStatus/>
      <FavLanguage/>
    </>
  )
}

export default App
