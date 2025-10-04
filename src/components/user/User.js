


const User = ({user, removeUser}) => {
    return(
        <>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                            <button className="btn btn-danger" onClick={()=> removeUser(user.id)}>Remove user</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    )
}




export default User;