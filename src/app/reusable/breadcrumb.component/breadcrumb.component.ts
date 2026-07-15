import { Component, Input } from '@angular/core';
import { ICrumbList } from '../../models/interfaces/structures';

@Component({
  selector: 'app-breadcrumb',
  imports: [],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
})
export class BreadcrumbComponent {
  @Input() breadcrumbs: ICrumbList | null = null;
}
