// stores/authstore.js
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import { isUserLoggedIn } from '@/Auth/utils'
import { toast } from 'vue-sonner'

export const AuthStore = defineStore("authstore", ()=>{
    const router = useRouter()
    const loggedIn = ref(false)
    const user = ref(null)
      
  // Initialize authentication state
  const InitiliazeAuth = () => {
    const userData = isUserLoggedIn()
    if(userData){
        loggedIn.value = true
        user.value = userData
    }else{
        loggedIn.value = false
        user.value = null
    }
  }
  //Initialize store creation
  InitiliazeAuth()

  function updateIsLoggedInToTrue(userData = null){
    loggedIn.value = true
    if(userData){
        user.value = userData
    }
  }
  function isLoggedInToFalse(){
    loggedIn.value = false
    user.value = null
  }
  function logout(){
     // Remove all auth data from localStorage
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('user')

    //update store state
     isLoggedInToFalse()

     //redirect to login
     router.push({name:'login'}).then(()=>{
        toast.success(
            "You have successfully logged out",
            {
                timeout: 2000
            }
        )
     })
  }
  return{
    loggedIn,
    user,
    updateIsLoggedInToTrue,
    isLoggedInToFalse,
    logout,
    InitiliazeAuth

  } 

})