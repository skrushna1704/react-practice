import { useEffect } from 'react'
import './App.css'
// import useLocalStorage from './component/localStrorageHook/useLocalStorage'
// import Controlled from './component/controoledComponent/Controlled'
// import Uncontrolled from './component/uncontrolledComponent/Uncontrolled'
import FormDataApi from './component/formDataApi/FormDataApi'
import { UserProvider, useUser } from './component/contextApi/ContextApi'
import SelectText from './component/useRef/SelectText'
import CounterButton from './component/CounterButton/CounterButton'
import Todo from './component/Todo/Todo'
import ToggleComponent from './component/toggleComponent/ToggleComponent'
import UserList from './component/UserList/UserList'
import Controlled from './component/controoledComponent/Controlled'
import ShowHideCompoent from './component/ShowHideComponent/ShowHideCompoent'
import ColorPicker from './component/colorPicker/ColorPicker'
import CahracterCounter from './component/CharatcterCounter/CahracterCounter'
import StartRating from './component/starRating/StartRating'
import Tabs from './component/Tabs/Tabs'
import Accordion from './component/Accordion/Accordion'
import Modal from './component/Modal/Modal'
import Pagination from './component/pagination/Pagination'
import SearchFilterDebounce from './component/search-filter-debounce/SearchFilterDebounce'
import Timer from './component/TimerStopwatch/Timer'
import InfiniteScroll from './component/infiniteScroll/InfiniteScroll'
import Shoppingcart from './component/ShoppingCart/Shoppingcart'
import { Cart } from './component/ShoppingCart/Cart'
import { Route, Routes } from 'react-router-dom'
import StateManagementMultiStateForm from './component/state-management-multiForm/StateManagementMultiStateForm'

// import UploadFile from './component/uploadFile/UploadFile'
// import DragAndDrop from './component/drag-and-drop/DragAndDrop'
// import useFetch from './component/customHooks/useFetch'
// import SearchFilterDebounce from './component/search-filter-debounce/SearchFilterDebounce'
// import StateManagementMultiStateForm from './component/state-management-multiForm/StateManagementMultiStateForm'

// Simple component using context
const UserDisplay = () => {
  const { user, updateUser } = useUser()
  
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      <h3>User: {user.name}</h3>
      <p>Email: {user.email}</p>
      <button onClick={() => updateUser({ name: "Jane", email: "jane@test.com", age: 25 })}>
        Update User
      </button>
    </div>
  )
}

function App() {
  //custom hook
  // const {data,loading,error,refetch,reset}=useFetch({url:"https://jsonplaceholder.typicode.com/posts"})
  // console.log("custom hook data is",data)
/******************************************************************* */

//custom Local Storage Hook
// const [value, setValue] = useLocalStorage("name", "John")
// useEffect(() => {
//   const timer = setTimeout(() => {
//     setValue(value)
//     console.log("Final value after stopping typing:", value)
//   }, 1000)
//   return () => clearTimeout(timer)
// }, [value])


  return (
    <UserProvider>
      <div>
        {/* <Shoppingcart/>
        <Routes>
          <Route path="/cart" element={<Cart />} />
        </Routes> */}
        {/* <InfiniteScroll/> */}
        {/* <Timer/> */}
        {/* <Pagination/> */}
        {/* <Modal/> */}
        {/* <Accordion/> */}
        {/* <Tabs/> */}
        {/* <StartRating/> */}
        {/* <CahracterCounter/> */}
        {/* <ColorPicker/> */}
        {/* <ShowHideCompoent/> */}
        {/* <UserList/> */}
        {/* <ToggleComponent  /> */}
        {/* <CounterButton/> */}
        {/* <SelectText/> */}
        {/* <UserDisplay /> */}
         {/* <Controlled/> */}
       {/* <Uncontrolled/> */}
        {/* <FormDataApi/> */}
        {/* <SearchFilterDebounce /> */}
        <StateManagementMultiStateForm />
        {/* <DragAndDrop/> */}
        {/* <UploadFile/> */}
        {/* <input type="text" value={value} onChange={(e)=>setValue(e.target.value)}/> */}
      </div>
    </UserProvider>
  )
}

export default App
