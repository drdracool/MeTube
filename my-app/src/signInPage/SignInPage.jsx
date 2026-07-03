import { FaCat } from "react-icons/fa";
import { useRef, useState } from "react";
import "./SignInPage.css"
import { UserModel } from "../models/UserModel";
import { useNavigate } from "react-router";

export default function SignInPage() {
    const [showMessage, setShowMessage] = useState(false);
    const usernameRef = useRef();
    const passwordRef = useRef();
    let navigate = useNavigate();

    function logIn() {
        console.log("logging in");
        
        const userInput = new UserModel(usernameRef.current.value, passwordRef.current.value);
        
        const handleLogin = async() => {
            try {
                const response = await fetch("http://localhost:8080/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(userInput)
                });
                if (response.status == 404) {
                    setShowMessage(true);
                } else {
                    const data = await response.json();
                    sessionStorage.setItem("username", data.username);
                    sessionStorage.setItem("token", data.token);
                    navigate("/");
                }
                
            } catch (error) {
                console.log(error);
            }
        }
        handleLogin();
    }

    return (
        <div id='bodyContent'>
            <div id="content">
                <div id="signInModal">
                    <div id="signInUp" onClick={() => navigate("/")}>
                        <FaCat id="catIcon"/>
                    </div>
                    <div id="signInDown">
                        <div id="signInLeft">
                            <div id="signInText">Sign in</div>
                            <div id="signInToContinueText">to continue to MeTube</div>
                        </div>
                        <div id="signInRight">
                            <form id="signInInputArea" onSubmit={(e) => {
                                    e.preventDefault();
                                    logIn();
                                }}>
                                <div className="inputGroup">
                                    <input type="text" id="signUpUsernameInput" className="signInInput" required maxLength="20" placeholder=" " name="username" form="signInInputArea" ref={usernameRef}/>
                                    <div id="signUpUsernameLabel" className="signInLabel">Username</div>
                                </div>
                                <div className="inputGroup">
                                    <input type="password" id="signUpPasswordInput" className="signInInput" required maxLength="20" placeholder=" " name="password" form="signInInputArea" ref={passwordRef}/>
                                    <div id="signUpPasswordLabel" className="signInLabel">Password</div>
                                </div>
                                {showMessage != 0 && (
                                    <div id='signInMessageContainer'>
                                        <div id='modalMessage'>Sorry! Wrong username or password</div>
                                    </div>
                                )}
                            </form>
                            
                            <div id="signUpButtonArea">
                                <button id="signUpButton" className="signInButton" onClick={() => {
                                    navigate("/signup");
                                }}>Create account</button>
                                <button id="signUpSubmit" className="signInButton" form="signInInputArea" type="submit">Submit</button>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}
