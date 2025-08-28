import { Component } from '@angular/core';
import { Dailypay } from '../dailypay/dailypay';
import { Step } from "../step/step";
import { ProfessionalTeam } from "../professional-team/professional-team";
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-how-it-works',
  imports: [Dailypay, Step, ProfessionalTeam],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.css'
})
export class HowItWorks {

}
