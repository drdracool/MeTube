import { useRef, useState } from "react";
import { FaCat } from "react-icons/fa";
import { useNavigate } from "react-router";
import { UserModel } from "../models/UserModel";
import "./SignUpPage.css"

export default function SignUpPage() {
    const [showMessage, setShowMessage] = useState(0);
    const usernameRef = useRef();
    const passwordRef = useRef();
    const repeatPasswordRef = useRef();
    let navigate = useNavigate();

    function signUp() {
        console.log("logging in");
                
        const userInput = new UserModel(usernameRef.current.value, passwordRef.current.value);
        if (passwordRef.current.value != repeatPasswordRef.current.value) {
            repeatPasswordRef.current.setCustomValidity("The two passwords don't match.");
            repeatPasswordRef.current.reportValidity();
        } else {
            const handleSignUp = async() => {
                try {
                    const response = await fetch("http://localhost:8080/createUser", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(userInput)
                    });
                    const data = await response.text();
                    console.log(data);
                    
                    if (data != "false") {
                        console.log("sign up success");
                        setShowMessage(1);
                    } else {
                        console.log("username in use");
                        setShowMessage(2);
                    }
                    
                } catch (error) {
                    console.log(error);
                }
            }
            handleSignUp();
        }
        
    }

    return (
        <div id='bodyContent'>
            <div id="content">
                <div id="signUpModal">
                    <div id="signInUp" onClick={() => navigate("/")}>
                        <FaCat id="catIcon"/>
                    </div>
                    <div id="signInDown">
                        <div id="signInLeft">
                            <div id="signInText">Create a MeTube Account</div>
                            <div id="signInToContinueText">Choose your username and password</div>
                        </div>
                        <div id="signInRight">
                            <form id="signInInputArea" onSubmit={(e) => {
                                    e.preventDefault();
                                    signUp();
                                }}>
                                <div className="inputGroup">
                                    <input type="text" id="signUpUsernameInput" className="signInInput" required maxLength="20" placeholder=" " name="username" form="signInInputArea" ref={usernameRef}/>
                                    <div id="signUpUsernameLabel" className="signInLabel">Username</div>
                                </div>
                                <div className="inputGroup">
                                    <input type="password" id="signUpPasswordInput" className="signInInput" required maxLength="20" placeholder=" " name="password" form="signInInputArea" ref={passwordRef}/>
                                    <div id="signUpPasswordLabel" className="signInLabel">Password</div>
                                </div>
                                <div className="inputGroup">
                                    <input type="password" id="signUpPasswordDoubleInput" className="signInInput" required maxLength="20" placeholder=" " name="password" form="signInInputArea" ref={repeatPasswordRef}/>
                                    <div id="signUpPasswordLabel" className="signInLabel">Password (again)</div>
                                </div>
                                {showMessage != 0 && (
                                    <div id='signUpMessageContainer'>
                                        <Message showMessage={showMessage} />
                                    </div>
                                )}
                            </form>
                            
                            <div id="signUpButtonArea">
                                <button id="signUpButton" className="signInButton" onClick={() => {
                                    navigate("/signin");
                                }}>Go back to login</button>
                                <button id="signUpSubmit" className="signInButton" form="signInInputArea" type="submit">Submit</button>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}


function Message(showMessage) {
        if (showMessage.showMessage == 1) {
            return  <div id='modalMessage'>Your account is successfully created! Please <a href="/signin">log in</a></div>
        } else if (showMessage.showMessage == 2) {
            return <div id='modalMessage'>Sorry, this username is already in use</div>
        } 
}