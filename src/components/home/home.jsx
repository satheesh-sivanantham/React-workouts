
function viewUsername(user) {
    return `Hello ${user}`
}

function Home(Props) {
    const welcomeMessage = 'Welcome To'
    const isLoggedIn = true
    const userName = 'Satheesh';
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h1 className="text-center">{viewUsername(userName)} {welcomeMessage} Home Page</h1>
                        <p>{isLoggedIn ? 'You are in' : 'You are out'}</p>
                        <h3>Title: {Props.title}</h3>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Home