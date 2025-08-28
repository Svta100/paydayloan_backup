import { Component, HostListener } from '@angular/core';
import {  RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterOutlet,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  header_variable:any=false;

  @HostListener("document:scroll")

  scrollfunction(){
    if(document.body.scrollTop > 10 || document.documentElement.scrollTop > 10){
      this.header_variable=true
    }
    else{
      this.header_variable=false
    }
  }
}
