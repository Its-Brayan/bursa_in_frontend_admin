import axios from 'axios';
const axiosInst = axios.create({
    baseURL : 'https://bursa-in-backend.onrender.com/api/v1/',
    headers:{
        'Content-Type':'application/json',


    }
});
axiosInst.interceptors.request.use(
    (config) =>{

        const token = localStorage.getItem('access')
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) =>{
        return Promise.reject(error)
    }
)
axiosInst.interceptors.response.use(
    (response) => response,
    async(error)=>{
        if(error.response?.status===401){
            const resfreshToken = localStorage.getItem('refresh')
            if(resfreshToken){
                try{
                    response = await axiosInst.post(`https://bursa-in-backend.onrender.com/api/v1/users/login/refresh/`,{
                        refresh:resfreshToken
                    })
                   const newAccessToken = response.data.access
                   localStorage.setItem('access',newAccessToken)
                   error.config.headers.Authorization = `Bearer ${newAccessToken}`
                   return axios.request(error.config)


                }catch(refresherror){
                    localStorage.clear()
                    window.location.href="/login"
                }
            }
        }
        return Promise.reject(error)
    }
)
export default axiosInst;