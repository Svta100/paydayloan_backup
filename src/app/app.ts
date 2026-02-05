import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { LoanApply } from './loan-apply/loan-apply';
import { AboutUs } from './about-us/about-us';
import { Contactus } from './contactus/contactus';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngProject');

  projectName = "Learn Project";
  x = 20;
  hello(){
    this.x++
    console.log(this.x)
  }

  mylogo = ''
}
