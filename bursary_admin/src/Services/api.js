import axios from 'axios';
const axiosInst = axios.create({
    baseURL : 'http://0.0.0.0:8000/api/v1/',
    headers:{
        'Content-Type':'application/json',

    }
});
export default axiosInst;