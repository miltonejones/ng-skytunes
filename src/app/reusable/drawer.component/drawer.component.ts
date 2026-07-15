import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbOffcanvas, OffcanvasDismissReasons } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-drawer',
  imports: [],
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
})
export class DrawerComponent {
  @Input() drawerOpen: boolean = false;
  @Input() title: string = '';
  @Output() drawerToggle = new EventEmitter<any>();

  onDrawerToggle() {
    this.drawerToggle.emit();
  }
}
