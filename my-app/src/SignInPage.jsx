import { FaCat } from "react-icons/fa";
import "./SignInPage.css"

export default function SignInPage() {

    return (
        <div id='bodyContent'>
            <div id="content">
                <div id="signInModal">
                    <div id="signInUp">
                        <FaCat />
                    </div>
                    <div id="signInDown">
                        <div id="signInLeft">
                            <div id="signInText">Sign in</div>
                            <div id="signInToContinueText">to continue to MeTube</div>
                        </div>
                        <div id="signInRight">
                            <div id="inputArea">
                                <input type="text" id="signUpUsernameInput" />
                                <div id="signUpUsernameLabel">Username</div>
                                <input type="text" id="signUpPasswordInput" />
                                <div id="signUpPasswordLabel">Password</div>
                            </div>
                            <div id="signUpButtonArea">
                                <button id="signUpButton">Create account</button>
                                <button id="signUpSubmit">Submit</button>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}