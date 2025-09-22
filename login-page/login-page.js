

// async function login() {
//     // const baseUrl="https://dummyjson.com"
// // const email=document.getElementById("email").value;
// // const firstname=document.getElementById("firtsname").value;
// // const lastname=document.getElementById("lastname").value;
// const username=document.getElementById("username").value;
// const password=document.getElementById("password").value;

// try{
//     const response=await fetch (`${baseUrl}/users/add`,{
//         method:"POST",
//         headers:{"Content-Type":"application/json"},
//         body:JSON.stringify({

//             // email:email,
//             // firstname:firstname,
//             // lastname:lastname,
//             username:username,
//             password:password,
//         }),
//     });

//     const data = await response.json();

//     localStorage.setItem("token",data.accessToken);
//     // localStorage.setItem("email",email);
//     // localStorage.setItem("firstname",firstname);
//     // localStorage.setItem("lastname",lastname);
//     // localStorage.setItem("lastname",lastname);
//     localStorage.setItem("username",username);
//     localStorage.setItem("password",password);
//     console.log(data);
//     window.location.href="login-page.html"
    
// }catch(error){
// innerText="login failed! Try again.";
// }
// }
// async function login() {
//     const username=document.getElementById("username").value;
//     const password=document.getElementById("password").value;
     

//     try{
//        const response = await fetch("https://dummyjson.com/auth/login", {
//         method:"POST",
//         headers:{"Content-Type":"application/json"},
//         body: JSON.stringify({
//              username: username,
//                 password: password,
// }),
//        });
        
//         const data = await response.json();


//         localStorage.setItem("token",data.acessToken);
//         localStorage.setItem("Username",Username);
//         localStorage.setItem("Password",Password);
//         console.log(data);
//         window.location.href="login-page-dashboard.html";
        
//     }catch(error){
//     document.getElementById("error").innerText="login failed! Try again.";
//     }
//    }

