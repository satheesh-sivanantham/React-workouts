
import { useContext, useEffect, useState } from 'react';
import './arraymethods.css'
import { UserContext } from '../../App';
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// itrate an array using map() method 

const ArrayMethods = () => {
const mobiles = ["Nokia", "Iphone", "Moto", "Samsung"];
const cars = [
  { id: 1, name: "Audi",     price: 100000, description: "This is A1 model with LED lighting feature",                image: "https://hips.hearstapps.com/hmg-prod/images/2020-audi-a1-lead-1590990005.jpg", alt:"Audi car" },
  { id: 2, name: "BMW",      price: 120000, description: "This is X5 model with luxury interior and advanced safety", image: "https://hips.hearstapps.com/hmg-prod/images/2025-bmw-x5-xdrive40i-108-6824bd45baa30.jpg?crop=0.641xw%3A0.540xh%3B0.131xw%2C0.315xh&resize=1200%3A%2A", alt:"BMW car"},
  { id: 3, name: "Mercedes", price: 150000, description: "This is C-Class model with premium comfort and performance",image: "https://www.topgear.com/sites/default/files/2021/11/Mercedes_C300D_0000.jpg", alt:"Mercedes car" },
  { id: 4, name: "Tesla",    price: 130000, description: "This is Model S with autopilot and electric powertrain",    image: "https://hips.hearstapps.com/hmg-prod/images/2025-tesla-model-s-1-672d42e172407.jpg?crop=0.465xw%3A0.466xh%3B0.285xw%2C0.361xh&resize=1200%3A%2A", alt:"Tesla car" }
];


const dropDown = ["Orange", "Lemon", "Guva", "Grapes"];

const students = [
  { id: 1, name: "Arjun Kumar",  age: 20, grade: "A",  course: "Computer Science",        email: "arjun.kumar@example.com" },
  { id: 2, name: "Priya Sharma", age: 21, grade: "B+", course: "Information Technology",  email: "priya.sharma@example.com" },
  { id: 3, name: "Rahul Verma",  age: 19, grade: "A-", course: "Electronics",             email: "rahul.verma@example.com" },
  { id: 4, name: "Sneha Patel",  age: 22, grade: "A",  course: "Mechanical Engineering",  email: "sneha.patel@example.com" }
];

const listNumber = ["1","2","3","4","5","6","7","8","9","10"];
const findeveNumbers = listNumber.filter((number) => number % 2 === 0);

const tasks = [
    {id:1, taskName:"Array Method", completed:true},
    {id:2, taskName:"Filter Method", completed:false},
    {id:1, taskName:"Map Method", completed:true}
];

const completedTasks = tasks.filter((task) => task.completed);

const stacks = ["HTML", "CSS", "Javascript", "Mearstack"];

const filteredStacks = stacks.filter((stack) => stack.length > 5);

const tech = ["Youtube", "Twitter", "Instagram"];

const pushValue = () => {
    tech.push("Facebook");
    console.log('Tech', tech)
}

// const user = useContext(UserContext)

const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(false);
const [eror, setError] = useState('');

//Input value 
const [userName, setUserName] = useState('');


const handleChange = (event) => {
    setUserName(event.target.value);
}

const getUserList = async() => {
    setLoading(true)
    try{
    const userData = await axios.get("https://jsonplaceholder.typicode.com/users");
    setUsers(userData.data);
    }catch(e){
      setError(e);
      toast.error(`Error occur on fetch data: ${e}`, {
        position: "top-right",
        autoClose:2000
      })
    }finally{
        setLoading(false);
    }
}

useEffect(() => {
    getUserList();
},[])

return(
    <>
        <h1>Mobile List</h1>
        <ul>
            {mobiles.map((mobile)=> (
                <li>{mobile}</li>
            ))}
        </ul>

        <h1>Car List</h1>
        <div className="card-row"> 
            {cars.map((car) => (
                <div className="outer-card">
                    <img src={car.image} alt={car.alt} />
                    <h2 className="car-name">{car.name}</h2>
                    <h4>${car.price}</h4>
                    <p>{car.description}</p>
                    <button className="btn btn-primary d-block">Add to cart</button>
                </div>
            ))}
        </div>

        <h2>Select Dropdown</h2>
        <select>
            {dropDown.map((data) => (
                <option value={data}>{data}</option>
            ))}
        </select>
            <br />
            <br />
        <h1>Student Details</h1>
        <table className='table'>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Grade</th>
                    <th>Course</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                    {students.map((student) => (
                        <tr>
                        <td>{student.name}</td>
                        <td>{student.age}</td>
                        <td>{student.grade}</td>
                        <td>{student.course}</td>
                        <td>{student.email}</td>
                        </tr>
                    ))}
            </tbody>
        </table>

    <br />
    <br />
    <h1>Even Numbers</h1>
    {findeveNumbers.map((num) => (
      <p>{num}</p>
    ))}
    <br />
    <br />
    <h1>Completed Task list</h1>
    <ul>
    {completedTasks.map((task) => (
        <li>{task.taskName}</li>
    ))}
    </ul>
    <br />
    <br />
    <h1>Find word grater than 5</h1>
    <ul>
        {filteredStacks.map((stack)=>(
            <li>{stack}</li>
        ))}
    </ul>
     <br />
    <br />
    <h2>Push the value</h2>
    <button onClick={pushValue} className='btn btn-danger'>Submit</button>
    <h1>User List by axios</h1>
    <ul>
        {users.map((user) => (
            <li>{user.name}</li>
        ))}
    </ul>

    <div className="formValue">
        <label> Name: </label>
        <input type="text" onChange={handleChange} value={userName} />

        <p>Value: {userName}</p>
    </div>
    </>
)
}



export default ArrayMethods