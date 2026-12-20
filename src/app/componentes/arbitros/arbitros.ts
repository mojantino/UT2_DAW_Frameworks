import { Component } from '@angular/core';
import { arbitros } from './datos';

@Component({
  selector: 'app-arbitros',
  standalone: false,
  templateUrl: './arbitros.html',
})
export class Arbitros {
  arbitros = arbitros;
  ficha = arbitros[0];
}
