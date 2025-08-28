import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm} from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-contactus',
  imports: [FormsModule,CommonModule],
  templateUrl:'./contactus.html',
  styleUrl: './contactus.css'
})
export class Contactus {

  valueData:{fname:string,lname:string,email:string,phone:number,message:string}= {
    fname: '',
    lname: '',
    email: '',
    phone: 0,
    message: ''
  }
  submitData(fromData:NgForm){
    this.valueData = fromData.value;
    console.log(this.valueData.message)
    console.log(fromData.value);
    fromData.reset();
  }
}
