import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule,FormControl,FormGroup, FormBuilder, Validators,FormsModule} from '@angular/forms';

@Component({
  selector: 'app-loan-apply',
  imports: [ReactiveFormsModule,FormsModule,CommonModule],
  templateUrl: './loan-apply.html',
  styleUrl: './loan-apply.css'
})
export class LoanApply {

  loanForm:any
  constructor(private formData:FormBuilder){}

  ngOnInit(){

    this.loanForm = this.formData.group({
      amount:['',[Validators.required]],
      typeLoan:['',Validators.required],
      fname:['',Validators.required],
      lname:['',Validators.required],
      gender:[],
      email:['',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$')]],
      phone:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      dob:['',[Validators.required]],
      marriedStatus:['',[Validators.required]],
      numberDependent:['',[Validators.required]],
      houseNumber:['',[Validators.required]],
      houseOwner:['',[Validators.required]],
      timeAddres:['',[Validators.required]],
      employment:['',[Validators.required]],
      employmentIndustry:['',[Validators.required]],
      employerName:['',[Validators.required]],
      workPhone:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      lengthEmployee:[],
      totalIncome:['',[Validators.required]],
      address:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      landmark:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      city:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      state:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      policeStation:['',[Validators.required,Validators.pattern('^\\+?\\d{10,15}$')]],
      zipcode:['',[Validators.required]]
    })
  }

  loanSubmitFrom(){
    console.log(this.loanForm.value)
    this.loanForm.reset()
  }
}
