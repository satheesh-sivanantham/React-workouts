import './App.css';
import Home from './components/home/home';
import ProdudctList from './components/product-list/ProductList';
import ArrayMethods from './components/day-3/ArrayMethods';
import States from './components/dasy-4/states';
import { useEffect, useState } from 'react';
import UserForm  from './components/user/UserForm';
import  UserList from './components/user/UserList';
import FetchData from './components/day-5/FetchData';
import AxiosMethods from './components/day-6/AxiosMethods';
import {ProvideAppcontext} from './context/AppContext'


// const UserContext = createContext();

function App() {

  const teach = 'learn React';
  const Products = [
  { id: 1, name: "Laptop", price: 75000, description: "A high-performance laptop suitable for programming and design work." },
  { id: 2, name: "Smartphone", price: 30000, description: "A feature-rich smartphone with an excellent camera and fast processor." },
  { id: 3, name: "Headphones", price: 2500, description: "Wireless over-ear headphones with noise cancellation." },
  { id: 4, name: "Smartwatch", price: 15000, description: "A smartwatch with health tracking and fitness features." },
  { id: 5, name: "Gaming Mouse", price: 2000, description: "A high-precision gaming mouse with customizable buttons and RGB lighting." }
];

const user = {name:'satheesh', role:'developer'}

//User Management

const[users, setUsers] = useState([]);
const[loading, setLoading] = useState(true);

//Fetch User Data 
useEffect(() => {
  const fetchUserData = async() => {
    try{
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const userData = await response.json();
    setUsers(userData);
    setLoading(false);
    console.log('User Data', userData)
    }
    catch(err){
      console.log('Error on fetch data', err);
      setLoading(false);
    }
  };
  fetchUserData();
}, [])

//Add user
const addUser = (newUser) => {
  console.log('new User', newUser);
  setUsers([...users, newUser]);
   console.log('Final User list', users)
}


// Remove user 
const removeUser = (userId) => {
  setUsers(users.filter((user) => user.id !== userId));
}


  return (
    <div className='main-container'>
    <Home title={teach} />
    <ProdudctList Products ={Products} />
    {/* <UserContext.Provider value={user} > */}
    <ArrayMethods />
    {/* </UserContext.Provider> */}
    <States />

    <div className='user-container'>
      <h1>User Management</h1>
      <UserForm addUser = {addUser} />
        {loading ? (
          <p>Loading Data Please Wait......</p>
        ) : (
          <UserList users={users}  removeUser = {removeUser}/>
        )}

    </div>

    <FetchData />

    <ProvideAppcontext>
        <AxiosMethods />
    </ProvideAppcontext>

    
    </div>
  );
}

export default App;

// export  {UserContext};
