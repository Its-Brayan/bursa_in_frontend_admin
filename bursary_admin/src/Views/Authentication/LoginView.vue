<template>
   <v-container class=" fill-height d-flex align-center justify-center">
    <v-card class="pa-4" width="400" elevation="16">
        <v-card-item>
        <v-card-title class="text-capitalize text-h5 font-weight-bold">Welcome Back!</v-card-title>
        </v-card-item>
        <v-card-text>
        <v-text-field class="" label="Email" variant="outlined" prepend-inner-icon="mdi-email" v-model="form.email"></v-text-field>
        <v-text-field label="password"  variant="outlined" :append-inner-icon="visible ? 'mdi-eye' : 'mdi-eye-off'" :type="visible ? 'text':'password'" @click:append-inner="visible = !visible" v-model="form.password"></v-text-field>
        </v-card-text>
        <v-card-action>
            <v-btn block variant="outlined" :loading="loading" class="text-capitalize pa-5 bg-blue" @click="login_user">Login</v-btn>
        </v-card-action>
    </v-card>
    </v-container>
    </template>
    <script setup>
    import {ref,watch} from 'vue';
    import axiosInst from '@/Services/api';
    import { AuthStore } from '@/stores/authStore';
    import {toast} from 'vue-sonner';
    import {useRouter} from 'vue-router'
    const router = useRouter();
    const loading = ref(false)
    const visible = ref(false)
    let form = ref({
        email:'',
        password:''
    })
    function login_user(){
        const formdata = {
            ...form.value
        }
        if(!form.value) return;
        loading.value = true
        const store = AuthStore();
       setTimeout(() => (loading.value = false), 3700)
        axiosInst.post(`users/login/`,formdata)
        .then(response =>{
            if(response.data.access){
                console.log("login successfull");
                localStorage.setItem('access',response.data.access);
                localStorage.setItem('refresh',response.data.refresh);
                const message = response.data;
                const userdata = response.data;

                //store user data
                localStorage.setItem('access',response.data.access)
                localStorage.setItem('refresh',response.data.refresh)
                localStorage.setItem('user',JSON.stringify(response.data))
                store.updateIsLoggedInToTrue();
                router.push('/dashboard') 
                toast.success(`Welcome Back ${userdata.full_name}`)
            }
        }).catch(error =>{
            console.error("login failed",error)
            toast.error("Invalid credentials")
        })
    }
    </script>