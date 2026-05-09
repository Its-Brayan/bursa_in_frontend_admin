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
               <v-btn variant="outlined" density="compact" class="text-button" color="primary" @click="openApproveDialog(bursary.id)">Approve</v-btn>
               </v-col>
                <v-col>
               <v-btn variant="outlined" density="compact" class="text-button" color="red" @click="openRejectDialog(bursary.id)">Reject</v-btn>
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
                        <v-img :src="student_general.document_uploads?.id_document" height="110" class="rounded cursor-pointer" cover :href="student_general.document_uploads?.id_document" @click="idDialog = true"></v-img>
                        <v-btn variant="outlined" size="small" color="primary" class="mt-2" block @click="force_download(student_general.document_uploads?.id_document)">Download</v-btn>
                        <v-dialog v-model="idDialog" width="500" height="400">
                           <v-card>
                              <v-toolbar flat density="compact">
                                 <v-spacer></v-spacer>
                                 <v-btn icon="mdi-close" @click="idDialog = false"></v-btn>
               
                              </v-toolbar>
                               <v-img :src="student_general.document_uploads?.id_document" height="400" cover></v-img>
                           </v-card>
                        </v-dialog>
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
                    
                        <v-img :src="student_general.document_uploads?.school_id"height="110" class="rounded cursor-pointer" cover @click="SchId = true"></v-img>
                        <v-btn variant="outlined" size="small" color="primary" class="mt-2" block @click="force_download(student_general.document_uploads?.school_id)">Download</v-btn>
                    
                    </v-col>
                    <v-dialog v-model="SchId" width="500" height="400">
                       <v-toolbar flat density="compact">
                          <v-spacer></v-spacer>
                          <v-btn icon="mdi-close" @click="SchId = false"></v-btn>
                       </v-toolbar>
                        <v-img :src="student_general.document_uploads?.school_id" cover></v-img>
                    </v-dialog>
                  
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
                           <p>Number of siblings working</p>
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
                     <v-card class="pa-3">
                        <v-card-title>
                        <v-card-title>Transcript</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.student_transcript" class="cursor-pointer" @click="transcriptDialog = true"></v-img>
                        </v-card-text>
                        <v-card-action>
                        
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize"  @click="force_download(student_general.document_uploads?.student_transcript)">Download</v-btn>
                            
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="transcriptDialog" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="transcriptDialog = false"></v-btn>

                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.student_transcript"></v-img>
                        </v-card>
                     </v-dialog>
                  </v-col>
                    <v-col>
                     <v-card class="pa-3">
                        <v-card-title>
                        <v-card-title>Admission Letter</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.admission_letter" @click="admissionLetterDialog = true" class="cursor-pointer"></v-img>
                        </v-card-text>
                         <v-card-action>
                        
                            
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize"  @click="force_download(student_general.document_uploads?.admission_letter)">Download</v-btn>
                         
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="admissionLetterDialog" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="admissionLetterDialog = false"></v-btn>
                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.admission_letter"></v-img>
                        </v-card>
                     </v-dialog>
                  </v-col>
                    <v-col>
                     <v-card class="pa-3">
                        <v-card-title>
                        <v-card-title>Fee Structure</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.fee_structure" @click="feeStructureDialog = true" class="cursor-pointer"></v-img>
                        </v-card-text>
                         <v-card-action>
                          
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize"  @click="force_download(student_general.document_uploads?.fee_structure)">Download</v-btn>
                            
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="feeStructureDialog" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="feeStructureDialog = false"></v-btn>
                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.fee_structure"></v-img>
                        </v-card>
                     </v-dialog>
                  </v-col>
                    <v-col>
                     <v-card class="pa-3">
                        <v-card-title>
                        <v-card-title>Voters Card</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.voters_card" @click="votersCardDialog = true" class="cursor-pointer"></v-img>
                        </v-card-text>
                         <v-card-action>
                          
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize"  @click="force_download(student_general.document_uploads?.voters_card)">Download</v-btn>
                            
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="votersCardDialog" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="votersCardDialogDialog = false"></v-btn>
                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.voters_card"></v-img>
                        </v-card>
                     </v-dialog>
                  </v-col>
                    <v-col>
                     <v-card v-if="student_general.document_uploads?.death_certificate_mother" class="pa-3">
                        <v-card-title>
                        <v-card-title>Death Certificate(Mother)</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.death_certificate_mother" @click="deathCertDialogMother = true" class="cursor-pointer"></v-img>
                        </v-card-text>
                         <v-card-action>
                         
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize"  @click="force_download(student_general.document_uploads?.death_certificate_mother)">
                                 <!-- <a :href="student_general.document_uploads?.death_certificate_father" download></a> -->
                                 Download</v-btn>
                          
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="deathCertDialogMother" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="deathCertDialogMother = false"></v-btn>
                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.death_certificate_mother"></v-img>
                        </v-card>
                     </v-dialog>
                  </v-col>
                  </v-row>
               
                     <v-card v-if="student_general.document_uploads?.death_certificate_father" class="mt-4 pa-3" width="325">
                        <v-card-title>
                        <v-card-title value="Death Certificate Father">Death Certificate(father)</v-card-title>
                        </v-card-title>
                        <v-card-text class="pa-4">
                           <v-img height="120" cover :src="student_general.document_uploads?.death_certificate_father" @click="deathCertDialogFather = true" class="cursor-pointer"></v-img>
                        </v-card-text>
                         <v-card-action>
                          
                              <v-btn block variant="outlined" color="primary" density="compact"  class="text-capitalize" :href="student_general.document_uploads?.death_certificate_father" download>
                                 <!-- <a :href="student_general.document_uploads?.death_certificate_father" download></a> -->
                                 Download</v-btn>
                         
                        </v-card-action>
                     </v-card>
                     <v-dialog v-model="deathCertDialogFather" width="500" height="500">
                        <v-card>
                           <v-toolbar flat density="compact">
                              <v-spacer></v-spacer>
                              <v-btn icon="mdi-close" @click="deathCertDialogFather = false"></v-btn>
                           </v-toolbar>
                           <v-img :src="student_general.document_uploads?.death_certificate_father"></v-img>
                        </v-card>
                     </v-dialog>
             
            </v-card-text>

          </v-card>
          
       <v-dialog v-model="dialog" width="500">
         <v-card class="pa-4">
            <v-card-title class="d-flex justify-center align-center position-relative">
               <span class="font-weight-bold">Approve Application</span>
               <span>
                  <v-icon size="medium"  class="position-absolute right-0 mr-1 mt-n2 cursor-pointer" @click="dialog = false">mdi-close</v-icon>
               </span>
            </v-card-title>
            <v-card-text class="text-center">
               <p>Are you sure you want to approve this application?</p>
            </v-card-text>
            <v-card-actions>
               <v-btn color="primary" variant="outlined" block prepend-icon="mdi-check"
               @click="approve_or_reject(selected_bursary_id,'Approved', 'Your bursary has been approved')">Approve</v-btn>
            </v-card-actions>
            </v-card>
       </v-dialog>
       <v-dialog v-model="rejectDialog" width="500">
         <v-card class="pa-4">
            <v-card-title class="d-flex justify-center align-center position-relative">
               <span class="font-weight-bold">Reject Application</span>
               <span>
                  <v-icon size="medium"  class="position-absolute right-0 mr-1 mt-n2 cursor-pointer" @click="rejectDialog = false">mdi-close</v-icon>
               </span>
            </v-card-title>
            <v-card-text class="text-center">
               <p>Are you sure you want to reject this application?</p>
               <v-textarea v-model="rejection_reason" label="Reason for rejection" rows="3" class="mt-4" variant="outlined" row-height="20" autogrow></v-textarea>
            </v-card-text>
            <v-card-actions>
               <v-btn color="red" variant="outlined" block prepend-icon="mdi-close"
               @click="handleReject">Reject</v-btn>
            </v-card-actions>
            </v-card>
       </v-dialog>
    </v-container>
    
    </template>
    <script setup>
      import {ref,onMounted} from 'vue'
      import axiosInst from '@/Services/api';
      import { useRoute } from 'vue-router';
      import { toast } from 'vue-sonner'
      
      
      const route = useRoute()
      const idDialog = ref(false)
      const SchId = ref(false)
      const transcriptDialog = ref(false)
      const admissionLetterDialog = ref(false)
      const feeStructureDialog = ref(false)
      const votersCardDialog = ref(false)
      const dialog = ref(false)
      const rejectDialog = ref(false)
      const deathCertDialogFather = ref(false)
      const deathCertDialogMother = ref(false)
      const student_general = ref({})
      const rejection_reason = ref('')
      function openApproveDialog(bursaryId){
         selected_bursary_id.value = bursaryId
         dialog.value = true
         
      }
      function openRejectDialog(bursaryId){
         selected_bursary_id.value = bursaryId
         rejectDialog.value = true

      }
      function handleReject(){
         if(!rejection_reason.value.trim()){
            toast.error('Please provide a reason for rejection.')
            return
         }
         approve_or_reject(selected_bursary_id.value,'Rejected', rejection_reason.value)
      }
      function force_download(url){
         if (!url) return
         fetch(url)
           .then(response => response.blob())
           .then(blob => {
             const blobUrl = window.URL.createObjectURL(blob)
             const link = document.createElement('a')
             link.href = blobUrl
             link.download = url.split('/').pop() || 'download'
             document.body.appendChild(link)
             link.click()
             document.body.removeChild(link)
             window.URL.revokeObjectURL(blobUrl)
           })
           .catch(err => console.error('Download failed:', err))
      }
      
      const selected_bursary_id = ref(null)
    function approve_or_reject(bursaryId,new_status,admin_message){
      axiosInst.patch(`applications/change_application_status/${bursaryId}/`,{
         'status':new_status,
         'admin_message':admin_message || ''
        }).then(response =>{
         console.log("Status changed succcessfully",response.data)
         const bursary = student_general.value.bursary_applications.find(b => b.id === bursaryId)
         if(bursary){
            bursary.status_choices = new_status
            dialog.value = false
            rejectDialog.value = false
            rejection_reason.value = '' // Clear rejection reason after reject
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