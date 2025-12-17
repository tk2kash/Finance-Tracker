import './index.css'
import Logo from '../../assets/login-cover.png'
const LoginPage = () => {
    const username = "abc"
    const password = "abc"

    const onclick = async (values) => {
        if (username == values.username && password == values.password){
            console.log("logged in");
        } else { 
            console.log("inccorect username or password");
        } 
    }

    return(
        <div class="container">
            <div class="container-left"> 
                <div class="form-container">
                    <h1>Sign in</h1>
                        <a href="#" className="social">
                            <i class="fab fa-google-plus-g"></i>
                        </a>
                    <input type="username"placeholder="Username" name="username" required />
                    <input type="password" placeholder="Password" name="password" required />

                    <button onclick ={onclick()} >Login</button>
                </div>
            </div>
            <div class="container-right">
                <img class="login-image" src={Logo} alt="Logo" />;
            </div>
        </div>
    );


};

export default LoginPage;