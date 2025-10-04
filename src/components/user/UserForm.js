import { useState } from "react";



const UserForm = ({addUser}) => {

    const[name, setName] = useState('');
    const[email, setEmail] = useState('');

    const handleSumbit = (e)=> {
        e.preventDefault();

        if(!name || !email) return;

        const newUser = {
            id:Date.now(),
            name,
            email
        }

        addUser(newUser);
        setName('');
        setEmail('');
    }

    return(
        <>
            <form onSubmit={handleSumbit}>
                <div >
                    <input type="text" placeholder="Enter the name" value={name} onChange={(e) => setName(e.target.value) }/>
                    <input type="email" className="mx-3" placeholder="Enter the email" value={email} onChange={(e) => setEmail(e.target.value) }/>
                    <button className="btn btn-primary" type="submit">Add User</button>
                </div>
            </form>
        </>
    )
    
}


export default UserForm;