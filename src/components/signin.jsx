
import './signin.css'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
export function SignIn(){
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate=useNavigate();
async function handleLoginRequest() {
  try {
    const res = await fetch('https://amazon-clone-backend-4c6h.onrender.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const raw = await res.text();
    let data;
    try { data = JSON.parse(raw); } catch { data = null; }

    if (!res.ok) {
      toast.info(data?.message || `Login failed (${res.status})`);
      return;
    }

    if (typeof data?.token !== 'string' || !data.token) {
      toast.error('Login response did not include a token.');
      return;
    }

    localStorage.setItem('zodukoAuthToken', data.token);
    localStorage.setItem('userEmail', data.user?.email ?? email);
    toast.success('Login Successful');
    navigate('/');
  } catch {
    toast.error('Could not log in. Please try again.');
  }
}
    function navigateToSignup(){
        navigate('/signup')
    } 
  return(
    <>
    <ToastContainer position="top-center"/>
  <div className="loginpage">
    <div className="dialougebox" onKeyDown={(e) => {
    if (e.key === 'Enter') handleLoginRequest()
  }}>
        <div className="signin">Sign In</div>
      <div className="email">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='user' />
      </div>
      <div className="pass">
        <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='pass'/>
      </div>
      <div className="submit">
        <button onClick={handleLoginRequest} >Submit</button>
      </div>
    </div>
    <div className="redirect-signup">
      <span>Or Sign up by clicking </span>
      <button  onClick={navigateToSignup}>Sign up</button>
    </div>
  </div>
    </>
  )}