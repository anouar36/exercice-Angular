import { Component, EventEmitter, Input,Output   } from '@angular/core';
import { Activity } from '../model';

@Component({
  selector: 'app-activity-card',
  imports: [],
  templateUrl: './activity-card.html',
  styleUrl: './activity-card.css',
})
export class ActivityCard {

  @Input()activity!: Activity;
  @Output() delete = new EventEmitter<number>();

  getColer(){
    if(this.activity.props == 'sghir') return 'lightgreen';
    if(this.activity.props == 'mtwst') return 'orange';
    return 'red';
  }

}
