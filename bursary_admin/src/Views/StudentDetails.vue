<template>
    <v-container>
        <div class="d-flex justify-start pl-4">
            <p class="text-h5 text-capitalize font-weight-bold">Individual Scholarship for Kowalska, Ann</p>
        </div>
          <v-btn variant="text" density="compact" rounded="pill" class="text-capitalize bg-amber-lighten-4 text-brown-darken-1 text-body-2">Under Review</v-btn>
          <v-container>
          <v-row dense no-gutters class="text-grey">
            <v-col>
                <p>Program</p>
            </v-col>
            <v-col>
                Requested
            </v-col>
            <v-col>
                Deadline
            </v-col>
          </v-row>
          <v-row no-gutters dense>
            <v-col>
                Foundation Scholarship
            </v-col>
            <v-col>
                Ksh 7000
            </v-col>
            <v-col>
                Dec 15,2021
            </v-col>
          </v-row>
          </v-container>
          <v-card>
            <v-card-item>
            <v-card-title>
                General Information
            </v-card-title>
            </v-card-item>
            <v-card-text>
                <v-row dense justify="space-around">
                    <v-col cols="4">
                        <v-img></v-img>
                    </v-col>
                    <v-col cols="8">
                      <v-row dense class="font-weight-bold">
                        <v-col>
                           <p>Applicant Name</p>
                        </v-col>
                        <v-col>
                           <p>Gender</p>
                        </v-col>
                         <v-col>
                           <p>National Id Number</p>
                        </v-col>
                      
                        <v-col>
                           <p>County</p>
                        </v-col>
                        <v-col>
                           <p>Constituency</p>
                        </v-col>
                        <v-col>
                           <p>Ward</p>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col>
                           <p>{{ student_general.data?.full_name || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.data?.student_gender || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.data?.national_id_number || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.data?.county  || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.data?.constituency || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.data?.ward || '_' }}</p>
                           </v-col>
                      </v-row>
                     </v-col>
                </v-row>
            </v-card-text>
          </v-card>
 <v-card class="ma-2">
            <v-card-item>
            <v-card-title>
                Education Information
            </v-card-title>
            </v-card-item>
            <v-card-text>
                <v-row dense justify="space-around">
                    <v-col cols="4">
                        <v-img></v-img>
                    </v-col>
                    <v-col cols="8">
                      <v-row dense class="font-weight-bold">
                        <v-col>
                           <p>Institution Name</p>
                        </v-col>
                          <v-col>
                           <p>Course</p>
                        </v-col>
                        <v-col>
                           <p>Course Level</p>
                        </v-col>
                          <v-col>
                           <p>Admission Number</p>
                        </v-col>
                        <v-col>
                           <p>Year of Study</p>
                        </v-col>
                        <v-col>
                           <p>Year of Completion</p>
                        </v-col>
                        <v-col>
                           <p>Institution Postal Address</p>
                        </v-col>
                         <v-col>
                           <p>Institution tel number</p>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col>
                           <p>{{ student_education.data?.name_of_institution || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.data?.course_of_study || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_education.data?.course_level || '_' }}</p>
                           </v-col>
                           <v-col>
                           <p>{{ student_general.data?.registration_number || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_education.data?.year_of_study || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_education.data?.year_of_completion || '_' }}</p>
                           </v-col>
                            <v-col>
                              <p>{{ student_education.data?.institution_postal_address || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_education.data?.institution_tel_number || '_' }}</p>
                           </v-col>
                      </v-row>
                     </v-col>
                </v-row>
            </v-card-text>
          </v-card>
           <v-card class="ma-2">
            <v-card-item>
            <v-card-title>
                Family Information
            </v-card-title>
            </v-card-item>
            <v-card-text>
              
                      <v-row dense class="font-weight-bold">
                        <v-col>
                           <p>Father's Name</p>
                        </v-col>
                        <v-col>
                           <p>Fathers Occupation</p>
                        </v-col>
                        <v-col>
                           <p>Mothers Name</p>
                        </v-col>
                        <v-col>
                           <p>Mothers Occupation</p>
                        </v-col>
                        <v-col>
                           <p>Parents alive?</p>
                        </v-col>
                         <v-col>
                           <p>Fees Payer</p>
                        </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col>
                           <p>{{ student_family.data?.fathers_name  || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_family.data?.fathers_occupation ||  '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_family.data?.mothers_name || '_'}}</p>
                           </v-col>
                           <v-col>
                           <p>{{ student_family.data?.mothers_occupation || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_family.data?.parents_alive  || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_family.data?.paying_fees  || '_'}}</p>
                           </v-col>
                      </v-row>
                      <v-row dense class="font-weight-bold">
                        <v-col>
                           <p>Number of Siblings</p>
                        </v-col>
                        <v-col>
                           <p>Numbero fo siblings working</p>
                        </v-col>
                        <v-col>
                           <p>Number of siblings in business</p>
                           </v-col>
                           <v-col>
                           <p>Number of siblings in College</p>
                           </v-col>
                           <v-col>
                              <p>Number of siblings in Highschool</p>
                           </v-col>
                           <v-col>
                              <p>Annual Family income</p>
                           </v-col>
                      </v-row>
                      <v-row dense>
                        <v-col>
                           <p>{{ student_family.data?.number_of_siblings || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_family.data?.number_of_siblings_working || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_family.data?.number_of_siblings_in_business || '_'}}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_family.data?.number_of_siblings_in_college || '_'}}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_family.data?.number_of_siblings_in_highschool || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_family.data?.annual_family_income || '_'}}</p>
                        </v-col> 
                      </v-row>
                      <v-row dense class="font-weight-bold">
                           <v-col cols="2">
                              <p>Source of Income</p>
                           </v-col>
                             <v-col cols="2">
                              <p>Other Income sources</p>
                           </v-col>
                            <v-col cols="2">
                              <p>Amount spent on fees</p>
                           </v-col>
                      </v-row>
                         <v-row dense>
                           <v-col cols="2">
                              <p>{{ student_family.data?.source_of_income || '_' }}</p>
                           </v-col>
                             <v-col cols="2">
                              <p>{{ student_family.data?.other_income_sources || '_'}}</p>
                           </v-col>
                            <v-col cols="2">
                              <p>{{ student_family.data?.amount_spent_on_fees || '_' }}</p>
                           </v-col>
                      </v-row>
             
            </v-card-text>
          </v-card>
          
          
     
    </v-container>
    </template>
    <script setup>
      import {ref,onMounted} from 'vue'
      import axiosInst from '@/Services/api';
      import { useRoute } from 'vue-router';
      
      const route = useRoute()
      const student_general = ref({})
      const student_education =ref({})
      const student_family = ref({})
      const student_document = ref({})

      onMounted(async () =>{
         try{
            const {data: general_data} = await axiosInst.get(`applications/get/student-full-details/${route.params.id}/`)
            student_general.value = general_data
            // const {data: education_data} = await axiosInst.get(`applications/get/education-details/${route.params.id}/`)
            // student_education.value = education_data
            // const {data: family_data} = await axiosInst.get(`applications/get/family-details/${route.params.id}/`)
            // student_family.value = family_data
            // const {data: document_data} = await axiosInst.get(`applications/get/document-uploads/${route.params.id}/`)
            // student_document.value = document_data

         }catch(err){
            console.error("Failed to load student!",err)
         }
      }
      )
    </script>