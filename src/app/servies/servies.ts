import { Component } from '@angular/core';
import { Serviesloan } from "../serviesloan/serviesloan";
import { Stepdetails } from "../stepdetails/stepdetails";
import { Whychoose } from "../whychoose/whychoose";
import { ProfessionalTeam } from "../professional-team/professional-team";

@Component({
  selector: 'app-servies',
  imports: [Serviesloan, Stepdetails, Whychoose, ProfessionalTeam],
  templateUrl: './servies.html',
  styleUrl: './servies.css'
})
export class Servies {

}
