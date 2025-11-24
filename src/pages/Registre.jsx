import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Registre(){
const [values, setValues] = useState({
     username:"", 
     email:"", 
     password:"" 
    });
const [message, setMessage] = useState("");
 const [error, setError] = useState("");
 const navigate = useNavigate()
 const handleChange = (e) => {
        setValues({...values, [e.target.name]:e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3000/auth/registre', values)
            if(response.status === 201) {
                navigate('/login')
            }
        } catch(err) {
            console.log(err.message)
        }
    }
    return(  
        <div>
            <div>
                {message && <div style={{color:"green"}}>{message}</div>}
                {error && <div style={{color:"red"}}>{error}</div>}
                <h2>Registre</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                    <label>Username:</label>
                    <input type='text' name='username' value={values.username} onChange={handleChange} placeholder='enter username'/>

                    </div>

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
                    <Link to='/login'>Login</Link>
                </div>
            </div>
        </div>
    )
}