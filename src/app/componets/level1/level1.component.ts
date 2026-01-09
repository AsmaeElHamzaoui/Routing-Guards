import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule,Router } from '@angular/router';

@Component({
  selector: 'app-level1',
  imports: [RouterModule,FormsModule],
  templateUrl: './level1.component.html',
  styleUrl: './level1.component.css'
})
export class Level1Component {
  constructor(private router:Router){}

  number1 = 1;
  number2 = 2;
  userAnswer = 0;

  validateLevel(){
      if(this.userAnswer === this.number1 + this.number2){
        localStorage.setItem('levelPassed','true');
        this.router.navigate(['level2']);
      }else{
        alert('reponse incorecte');
      }
  }


}
