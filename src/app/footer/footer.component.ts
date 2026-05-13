import { Component } from '@angular/core';
import { WrapperService } from '../wrapper.service';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css'],
    standalone: false
})
export class FooterComponent {

  constructor(public wrapperService: WrapperService) { }

}
