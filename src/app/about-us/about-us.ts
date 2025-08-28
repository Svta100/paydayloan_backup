import { Component } from '@angular/core';
import { Whychoose } from '../whychoose/whychoose';
import { Counter } from "../counter/counter";
import { ProfessionalTeam } from "../professional-team/professional-team";

@Component({
  selector: 'app-about-us',
  imports: [Whychoose, Counter, ProfessionalTeam],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class AboutUs {

}
