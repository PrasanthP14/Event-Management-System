
import { useState } from 'react'
import { Link } from 'react-router-dom'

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
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="w-full max-w-xl bg-white p-12 rounded-2xl shadow-lg">

                <h1 className="text-4xl font-bold text-center mb-8">
                    Login Page
                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={logindata.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-black rounded-lg px-4 py-5 text-xl mb-6 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={logindata.password}
                        onChange={handleChange}
                        required
                        className="w-full border border-black rounded-lg px-4 py-5 text-xl mb-6 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl py-4 rounded-lg"
                    >
                        Login
                    </button>

                </form>

                <p className="text-center text-lg mt-7">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline"
                    >
                        Register
                    </Link>
                </p>

            </div>

        </div>
    )
}

export default Login
