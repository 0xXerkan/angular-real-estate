import { Component, inject } from '@angular/core';
import {HousingLocationComponent} from "../housing-location/housing-location.component";
import {HousingLocation} from "../housing-location";
import {HousingService} from "../housing.service";
import {CommonModule} from "@angular/common"; //needed as imports for common angular directives

@Component({
  selector: 'app-home',
  imports: [HousingLocationComponent, CommonModule], //import array needs to be updated with imports used by the component
  template: `
    <section>
      <form>
        <input type="text" placeholder="Filter by city" (input)="filterResults(filter.value)" (keydown.enter)="$event.preventDefault()" #filter />
        <button class="primary" type="button" (click)="clearResults(filter)">Clear</button>
      </form>
    </section>
    <section class="results">
      <app-housing-location *ngFor="let housingLocation of filteredLocationList" [housingLocation]="housingLocation"></app-housing-location>
    </section>
  `,
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  housingLocationList: HousingLocation[] = [];
  housingService: HousingService = inject(HousingService);
  filteredLocationList: HousingLocation[] = [];

  constructor() {
    this.filteredLocationList = this.housingLocationList = this.housingService.getAllHousingLocations();
  }
  // constructor() { //for use with db.json
  //   this.housingService.getAllHousingLocations().then((housingLocationList: HousingLocation[]) => {
  //     this.housingLocationList = housingLocationList;
  //     this.filteredLocationList = housingLocationList;
  //   })
  // }

  filterResults(text: string) {
    if (!text) this.filteredLocationList = this.housingLocationList;

    this.filteredLocationList = this.housingLocationList.filter(
        housingLocation => housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    )
  }

  clearResults(filter: HTMLInputElement) {
    this.filteredLocationList = this.housingLocationList;
    filter.value = "";
  }

}


