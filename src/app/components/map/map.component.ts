import { Component, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';


@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements AfterViewInit{

  private map!: L.Map;


    ngAfterViewInit(): void {
      this.map = L.map('map').setView([-35.4264, -71.6554], 13)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors',

      }).addTo(this.map);

      L.marker([-35.4264, -71.6554])
        .addTo(this.map)
        .bindPopup('Talca')
        .openPopup();

    }


    volara(lat: number, lng: number, zoom: number = 13):void{
      if (this.map){
        this.map.flyTo([lat, lng], zoom);
      }
    }

}
