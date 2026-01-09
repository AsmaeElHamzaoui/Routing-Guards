import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule ,Router} from '@angular/router';

@Component({
  selector: 'app-level2',
  imports: [RouterModule,FormsModule],
  templateUrl: './level2.component.html',
  styleUrl: './level2.component.css'
})
export class Level2Component {
  
  constructor(private router:Router){}
  answer='';
  correctAnswer='angular';
  validateLevel(){
    if(this.answer.toLowerCase() === this.correctAnswer){
          localStorage.setItem('levelPassed','true');
          this.router.navigate(['level3']);
    }else{
      alert('reponse incorecte');
    }

  }

}
