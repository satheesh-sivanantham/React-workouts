import { useEffect, useState } from "react"




const FetchData = () =>{

 const [data, setData] = useState([]);


 useEffect(()=> {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((res)=> setData(res))
    .catch((error)=> console.log('Error on fetch data', error))
 },[])

 return(
    <div> 
        <h2>Fetch Data Test</h2>
        <ul>
            {data.map((post)=> (
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    </div>
 )
}

export default FetchData;