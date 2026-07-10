function logout()
{
     localStorage.removeItem("LoggedIn",true);
     window.location.href = "login.html";
}