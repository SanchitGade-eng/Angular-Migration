import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Subject } from 'rxjs';
import { distinctUntilChanged, filter, map, takeUntil } from 'rxjs/operators';
import { WrapperService } from '../wrapper.service';
import { Contact } from '../contact';

@Component({
    selector: 'app-show',
    templateUrl: './show.component.html',
    styleUrls: ['./show.component.css'],
    standalone: false
})
export class ShowComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();

  constructor(
    public readonly wrapperService: WrapperService,
    private readonly sanitizer: DomSanitizer,
    private readonly route: ActivatedRoute
  ) {}

  /** Active contact for the template (synced from route via GlobalService). */
  get contact(): Contact {
    return this.wrapperService.globalService.currentContact;
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => params.get('id')),
        filter((id): id is string => id != null && id.length > 0),
        map((id) => Number.parseInt(id, 10)),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe((id) => this.syncContactFromRoute(id));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trustedPhoto(): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(this.contact.photo);
  }

  private syncContactFromRoute(id: number): void {
    this.wrapperService.globalService.showContact();
    this.wrapperService.checkContact(id);
    this.wrapperService.setContact(id);
  }
}
