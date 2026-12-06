
function Register() {
  return (
    <div>
      <h1>Event Management System</h1>

      <h2>Register</h2>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <br /><br />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <br /><br />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <br /><br />

        <label>Age</label>
        <input type="number" placeholder="Enter your age" />

        <br /><br />

        <button type="submit">Register</button>
      </form>

      <p>Already registered? Login</p>
    </div>
  )
}

export default Register
