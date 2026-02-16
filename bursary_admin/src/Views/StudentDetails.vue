<template>
    <v-container>
        <div class="d-flex justify-start pl-4">
            <p class="text-h5 text-capitalize font-weight-bold">Individual Scholarship for {{ student_general.full_name }}</p>
        </div>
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
            <v-col>Status</v-col>
            <v-col>
               Approve Application 
            </v-col>
            <v-col>
               Reject Application
            </v-col>
          </v-row>
          <v-row v-for="(bursary,index) in student_general.bursary_applications" :key="index"    dense>
            <v-col>
            <p class="text-body-2"> {{bursary.bursary_name || '_'}}</p>
            </v-col>
            <v-col>
             <p class="text-body-2">{{bursary.bursary_amount || '_'}}</p>
            </v-col>
            <v-col>
               <p class="text-body-2">{{ bursary.bursary_deadline || '_' }}</p>
            </v-col>
            <v-col>
                <v-chip size="small" density="comfortable" variant="outlined" :color="
    bursary.status_choices === 'Pending'
      ? 'orange'
      : bursary.status_choices === 'Approved'
      ? 'green'
      : 'red'
  " class="text-white" > {{bursary.status_choices || '_'}}</v-chip>
            </v-col>
               <v-col>
               <v-btn variant="outlined" density="compact" class="text-button" color="primary" @click="approve_or_reject(bursary.id,'Approved')">Approve</v-btn>
               </v-col>
                <v-col>
               <v-btn variant="outlined" density="compact" class="text-button" color="red" @click="approve_or_reject(bursary.id,'Rejected')">Reject</v-btn>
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
                    <v-col cols="2">
                        <v-img :src="student_general.document_uploads?.id_document" height="110" class="rounded" cover></v-img>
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
                           <p>{{ student_general.personal_details?.full_name || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.personal_details?.student_gender || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.personal_details?.national_id_number || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.personal_details?.county  || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.personal_details?.constituency || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.personal_details?.ward || '_' }}</p>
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
                    <v-col cols="2">
                    
                        <v-img :src="student_general.document_uploads?.school_id"height="110" class="rounded" cover></v-img>
                       
                    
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
                           <p>{{ student_general.education_details?.name_of_institution || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.personal_details?.course_of_study || '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.education_details?.course_level || '_' }}</p>
                           </v-col>
                           <v-col>
                           <p>{{ student_general.personal_details?.registration_number || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.education_details?.year_of_study || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.education_details?.year_of_completion || '_' }}</p>
                           </v-col>
                            <v-col>
                              <p>{{ student_general.education_details?.institution_postal_address || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.education_details?.institution_tel_number || '_' }}</p>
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
                           <p>{{ student_general.family_details?.fathers_name  || '_'}}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.family_details?.fathers_occupation ||  '_' }}</p>
                        </v-col>
                        <v-col>
                           <p>{{ student_general.family_details?.mothers_name || '_'}}</p>
                           </v-col>
                           <v-col>
                           <p>{{ student_general.family_details?.mothers_occupation || '_' }}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.family_details?.parents_alive  || '_'}}</p>
                           </v-col>
                           <v-col>
                              <p>{{ student_general.family_details?.paying_fees  || '_'}}</p>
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
                           <p>{{ student_general.family_details?.number_of_siblings || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_general.family_details?.number_of_siblings_working || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_general.family_details?.number_of_siblings_in_business || '_'}}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_general.family_details?.number_of_siblings_in_college || '_'}}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_general.family_details?.number_of_siblings_in_highschool || '_' }}</p>
                        </v-col>
                          <v-col>
                           <p>{{ student_general.family_details?.annual_family_income || '_'}}</p>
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
                              <p>{{ student_general.family_details?.source_of_income || '_' }}</p>
                           </v-col>
                             <v-col cols="2">
                              <p>{{ student_general.family_details?.other_income_sources || '_'}}</p>
                           </v-col>
                            <v-col cols="2">
                              <p>{{ student_general.family_details?.amount_spent_on_fees || '_' }}</p>
                           </v-col>
                      </v-row>
             
            </v-card-text>
          </v-card>
          <v-card>
            <v-card-item>
               <v-card-title>
                  Document Uploads
               </v-card-title>
            </v-card-item>
            <v-card-text>
               <v-row>
                  <v-col>
                     <v-card>
                        <v-card-title>
                        <v-card-title>Transcript</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.student_transcript"></v-img>
                        </v-card-text>
                        <v-card-action>
                           <v-row class="d-flex" justify="space-around">
                              <v-col>
                              <v-btn variant="outlined" color="orange" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.student_transcript">View</v-btn>
                              </v-col>
                               <v-col>
                              <v-btn variant="outlined" color="primary" density="compact"  class="text-capitalize"  download>Download</v-btn>
                              </v-col>
                           </v-row>
                        </v-card-action>
                     </v-card>
                  </v-col>
                    <v-col>
                     <v-card>
                        <v-card-title>
                        <v-card-title>Admission Letter</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.admission_letter"></v-img>
                        </v-card-text>
                         <v-card-action>
                           <v-row class="d-flex" justify="space-around">
                              <v-col>
                              <v-btn variant="outlined" color="orange" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.admission_letter">View</v-btn>
                              </v-col>
                               <v-col>
                              <v-btn variant="outlined" color="primary" density="compact"  class="text-capitalize"  download>Download</v-btn>
                              </v-col>
                           </v-row>
                        </v-card-action>
                     </v-card>
                  </v-col>
                    <v-col>
                     <v-card>
                        <v-card-title>
                        <v-card-title>Fee Structure</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.fee_structure"></v-img>
                        </v-card-text>
                         <v-card-action>
                           <v-row class="d-flex" justify="space-around">
                              <v-col>
                              <v-btn variant="outlined" color="orange" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.fee_structure">View</v-btn>
                              </v-col>
                               <v-col>
                              <v-btn variant="outlined" color="primary" density="compact"  class="text-capitalize"  download>Download</v-btn>
                              </v-col>
                           </v-row>
                        </v-card-action>
                     </v-card>
                  </v-col>
                    <v-col>
                     <v-card>
                        <v-card-title>
                        <v-card-title>Approval Letter</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.approval_letter"></v-img>
                        </v-card-text>
                         <v-card-action>
                           <v-row class="d-flex" justify="space-around">
                              <v-col>
                              <v-btn variant="outlined" color="orange" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.approval_letter">View</v-btn>
                              </v-col>
                               <v-col>
                              <v-btn variant="outlined" color="primary" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.approval_letter" download>
                                 <!-- <a :href="student_general.document_uploads?.approval_letter" download></a> -->
                                 Download</v-btn>
                              </v-col>
                           </v-row>
                        </v-card-action>
                     </v-card>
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
   
    function approve_or_reject(bursaryId,new_status){
      axiosInst.patch(`applications/change_application_status/${bursaryId}/`,{
         'status':new_status
        }).then(response =>{
         console.log("Status changed succcessfully",response.data)
         const bursary = student_general.value.bursary_applications.find(b => b.id === bursaryId)
         if(bursary){
            bursary.status_choices = new_status
         }
        }).catch(err => {
         console.error("Failed to change status", err)
        })


    }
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