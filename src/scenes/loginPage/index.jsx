import './index.css'
import Logo from '../../assets/login-cover.png'
import { useState } from 'react';
const LoginPage = () => {
    const username = "abc";
    const password = "abc";

    const [usernameInput, setUsernameInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");

    console.log(usernameInput);
    console.log(passwordInput); 

    const onclick = async () => {
        if (username == usernameInput && password == passwordInput){
            console.log("logged in");
        } else {
            console.log("incorrect username or password");
        } 
    }

    return(
        <div className="container">
            <div className="container-left"> 
                <div className="form-container">
                    <h1>Sign in</h1>
                        <a href="#" className="social">
                            <i className="fab fa-google-plus-g"></i>
                        </a>
                    <input 
                        type="username" 
                        placeholder="Username" 
                        name="username"
                        value={usernameInput} 
                        onChange={(e) => setUsernameInput(e.target.value)} 
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        name="password" 
                        value={passwordInput} 
                        onChange={(e) => setPasswordInput(e.target.value)} 
                        required 
                    />

                    <button onClick={onclick}>Login</button>
                </div>
            </div>
            <div className="container-right">
                <img className="login-image" src={Logo} alt="Logo" />
            </div>
        </div>
    );


};

export default LoginPage;