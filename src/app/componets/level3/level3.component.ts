import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule,Router } from '@angular/router';

@Component({
  selector: 'app-level3',
  imports: [RouterModule,FormsModule],
  templateUrl: './level3.component.html',
  styleUrl: './level3.component.css'
})
export class Level3Component {
  constructor(private router:Router){}

  selectedAnswer='';
  correctAnswer='Option B';
  
  validateLevel(){
    if(this.selectedAnswer===this.correctAnswer){
      localStorage.setItem('levelPassed','true');
      this.router.navigate(['']);
    }else{
      alert('reponse incorecte');
    }
  }

}
