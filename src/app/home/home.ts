import { Component} from '@angular/core';
import { Money } from "../money/money";
import { Dailypay } from "../dailypay/dailypay";
import { Counter } from "../counter/counter";
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AboutUs } from "../about-us/about-us";
import { BlogPost } from "../blog-post/blog-post";
@Component({
  selector: 'app-home',
  imports: [Money, Dailypay, Counter, RouterLink, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
