const accountPage = document.querySelector(".account-page");

if (accountPage) {

    const loginForm = document.querySelector(".login-form");
    const signupForm = document.querySelector(".signup-form");

    const showSignup = document.querySelector("#show-signup");
    const showLogin = document.querySelector("#show-login");

    // SHOW SIGN UP
    showSignup.addEventListener("click", (event) => {
        event.preventDefault();

        loginForm.hidden = true;
        signupForm.hidden = false;
    });

    // SHOW LOGIN
    showLogin.addEventListener("click", (event) => {
        event.preventDefault();

        signupForm.hidden = true;
        loginForm.hidden = false;
    });

}