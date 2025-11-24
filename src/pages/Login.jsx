import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
export default function Login(){
  const [values, setValues] = React.useState({
     email:"", 
     password:"" 
    });
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
 const navigate = useNavigate()
      const handleChange = (e) => {
        setValues({...values, [e.target.name]:e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3000/auth/login', values)
            if(response.status === 201) {
                localStorage.setItem('token', response.data.token)
                navigate('/')
            }
        } catch(err) {
            setMessage("erreur du server")
        }
    }
    return(  
        <div>
            <div>
                {message && <div style={{color:"green"}}>{message}</div>}
                {error && <div style={{color:"red"}}>{error}</div>}
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                    <label>Emaail:</label>
                    <input type='text' name='email' value={values.email} onChange={handleChange} placeholder='enter username'/>

                    </div>

                    <div>
                    <label>Password:</label>
                    <input type='password' name='password' value={values.password} onChange={handleChange} placeholder='enter your password'/>
                    </div>
                    <button type='submit'>submit</button>         
                </form>

                <div>
                    <p>Already have an ancount ?</p>
                    <Link to='/registre'>Registre</Link>
                </div>
            </div>
        </div>
    )
}