import { Component, ViewChild } from '@angular/core';
import { MapComponent} from '../../components/map/map.component';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [MapComponent, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  @ViewChild(MapComponent) mapComponent!: MapComponent;

  searchterm :string = '';

  private locations: Record<string, {lat: number; lng: number}> = {
    talca: {lat: -35.4264, lng: -71.6554},
    santiago: {lat: -33.4264, lng: -70.6554},
    concepcion: {lat: -36.4264, lng: -72.6554},
    temuco: {lat: -36.4264, lng: -72.6554}
  }

  onSearch(){
    const nombreciudad = this.searchterm.trim().toLowerCase();

    const location = this.locations[nombreciudad];

    if(location && this.mapComponent){
      this.mapComponent.volara(location.lat, location.lng);
    }else{
      alert('Lugar no Econtrado')

    }

  }

}
