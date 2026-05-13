import { Component } from '@angular/core';
import { WrapperService } from '../wrapper.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: false
})
export class HeaderComponent {

  constructor(public wrapperService: WrapperService) { }

}
