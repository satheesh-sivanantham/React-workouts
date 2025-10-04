import axios from 'axios';
import { useEffect, useState } from 'react';
import {useAppContext} from '../../context/AppContext'




const AxiosMethods = () => {
    const [postdata, setPostdata] = useState([]);
    const [postData, setPostData] = useState(
        {
            title: '',
            body: ''
        }
    )

    const handleSubmit = () => {
        //Post Data 
        axios.post('https://jsonplaceholder.typicode.com/posts', postData)
            .then((response) => {
                console.log('Post Data Created', response.data)
                setPostData({ title: '', body: '' }); //Reset the input data after posted 
            })
            .catch((error) => console.log('Cannot able to post the data'))
    }


    useEffect(() => {
        //Get Data 
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then((response) => setPostdata(response.data))
            .catch((error) => console.log('Error onfetch api'))

    }, [])

    console.log('Get data by axios', postdata);
      //Context
    const userContext = useAppContext();

    return (
        <div>
            <input
                type='text'
                placeholder='Enter the title'
                value={postData.title}
                onChange={(e) => setPostData({ ...postData, title: e.target.value })}
            />&nbsp;&nbsp;
            <input
                type='text'
                placeholder='Enter the body'
                value={postData.body}
                onChange={(e) => setPostData({ ...postData, body: e.target.value })}
            />&nbsp;&nbsp;
            <button className='btn btn-primary' onClick={handleSubmit}>Submit</button> 

            <div>
                
                <h5>User Credentials</h5> <br /> <br />
                <span>Username: <b>{userContext.name}</b></span><br /> <br />
                <span>Password: <b>{userContext.password}</b></span><br /> <br />

            </div>
            

        </div>
    )


}

export default AxiosMethods;