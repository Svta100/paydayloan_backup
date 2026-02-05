import { Component} from '@angular/core';
import { FormsModule} from '@angular/forms'
import { Router, RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-money',
  imports: [FormsModule,RouterLink,RouterOutlet],
  templateUrl: './money.html',
  styleUrl: './money.css'
})
export class Money {
  bgclor= 'background-color: rgba(205, 220, 57, 0.40)';

  getAmount: number = 0;
  annualRate: number = 0;
  getYear: number = 0;
  interestAmount: any = 0;
  totalAmount:any= 0;
  emi: any = 0;
  
  amount(event: any) {
    this.getAmount = Number(event.target.value);
    console.log(this.getAmount)
    this.recalculate();
  }
  
  getYearRate(event: any) {
    this.annualRate = Number(event.target.value);
    console.log(this.annualRate)
    this.recalculate();
  }
  
  getYearAmount(event: any) {
    this.getYear = Number(event.target.value);
    console.log(this.getYear)
    this.recalculate();
  }
  
  recalculate() {
    if (this.getAmount > 0 && this.annualRate > 0 && this.getYear > 0) {
      // Simple interest
      //this.interestAmount = (this.getAmount * this.annualRate * this.getYear) / 100;
      // Total amount
     // this.totalAmount = this.getAmount + this.interestAmount;
  
      // EMI
      const P = this.getAmount;
      const R = this.annualRate / (12 * 100); // Monthly interest rate
      const N = this.getYear * 12;            // Months
  
      this.emi = Number((P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)).toFixed(2);
    
      // Total amount
      this.totalAmount = Number(this.emi * N).toFixed(2);
      // Simple interest
      this.interestAmount = Number(this.totalAmount-P).toFixed(2);
      
    } else {
      this.interestAmount = 0;
      this.totalAmount = 0;
      this.emi = 0;
    }
  
    //console.log("Recalculated => EMI:", this.emi, "Total:", this.totalAmount);
  }

}
