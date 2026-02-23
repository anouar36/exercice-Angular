import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Activity } from './model';
import { ActivityCard } from './activity-card/activity-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ActivityCard, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exercice-abde-hafide');

  stringsherch='';

  activityCard: Activity[]= [
    {id:1,name:'anouar',type:'mrocco',props:'mtwst'},
    {id:2,name:'bila',type:'mrocco',props:'sghir'},
    {id:3,name:'mehdi',type:'mrocco',props:'kbir'}
  ]

  delete(id:number){
    this.activityCard = this.activityCard.filter(a => a.id !== id);
  }

  affich(){
    return this.activityCard.filter(a => a.name.toLowerCase().includes(this.stringsherch));
  }




}
