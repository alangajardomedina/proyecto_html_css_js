const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", (event)=>{
    event.preventDefault()
    
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    
    if(email==="admin@gmail.com" && password==="123456789012"){
        //Un payload es la información que almaceno en un Token:
        const payload = {
            email,
            rol: "admin",
            exp: Date.now() + (60000/2)
        }
        //Ver el tiempo del TOKEN, no olvidar!
        //Ahora crearemos el token con su información(payload)
        const token = btoa( JSON.stringify(payload) )
        localStorage.setItem("token",token)
        window.location.href = "src/admin/admin.html"
    }
})