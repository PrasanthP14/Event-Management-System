
import { useState } from 'react'

function Login() {

    const [logindata, setFormdata] = useState({
        email: "",
        password: ""
    })

    function handleChange(e) {
        setFormdata({
            ...logindata,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        console.log(logindata)
        alert("Login Successfully")
    }

    return (
        <div>
            <div style={{textAlign:"center", padding:"30px", backgroundColor:"lightblue", width:"300px", margin:"100px auto", borderRadius:"10px"}}>

                <h2>Login Page</h2>

                <form onSubmit={handleSubmit}>

                    <input type="email" name="email" placeholder="Enter Email" value={logindata.email} onChange={handleChange} style={{padding:"10px", margin:"10px", width:"90%"}} />
                    <br /><br />
                    <input type="password" name="password" placeholder="Enter Password" value={logindata.password} onChange={handleChange} style={{padding:"10px", margin:"10px", width:"90%"}} />
                    <br /><br />
                    <button type="submit" style={{padding:"10px 30px", backgroundColor:"blue", color:"white", border:"none", borderRadius:"5px"}}>Login
                    </button>

                </form>

            </div>
        </div>
    )
}

export default Login
