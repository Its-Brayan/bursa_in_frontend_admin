export function isUserLoggedIn(){
    const token = localStorage.getItem('access')
    const user = localStorage.getItem('user')

    if(!token || !user){
        return null
    }

    //check if token expired
    try{
        const payload = JSON.parse(atob(token.split('.')[1]))
        const currenttime = Date.now() / 1000
        if(payload.exp < currenttime){
            //Token expired, clear storage
            localStorage.removeItem('access')
            localStorage.removeItem('refresh')
            localStorage.removeItem('user')
            return null
        }
        
    }catch(error){
        //Invalid token format
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')
        localStorage.removeItem('user')
        return null
    }
    return JSON.parse(user)
}