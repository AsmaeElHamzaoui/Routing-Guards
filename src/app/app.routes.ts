import { Routes } from '@angular/router';
import { HomeComponent } from './componets/home/home.component';
import { Level1Component } from './componets/level1/level1.component';
import { Level2Component } from './componets/level2/level2.component';
import { Level3Component } from './componets/level3/level3.component';
import { LevelGuard } from './guards/level.guard';

export const routes: Routes = [

    // chemain (path) , component , guards 
    {path: '', component : HomeComponent},
    {path: 'level1', component : Level1Component },
    {path: 'level2', component : Level2Component , canActivate:[LevelGuard] },
    {path: 'level3', component : Level3Component , canActivate:[LevelGuard] },
    {path: '**', redirectTo:''},



];
