import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { AvatarComponent } from '../../../shared/components/avatar/avatar.component';
import { TextWriterDirective } from '../../../shared/directives/textwriter.directive';

type aboutPreset = 'full' | 'abstraction'

@Component({
    imports: [
        AvatarComponent,
        TextWriterDirective
    ],
    selector: 'nth-about',
    styleUrl: './about.component.css',
    templateUrl: './about.component.html',
})
export class AboutComponent {

    private readonly router = inject(Router)
    protected view = signal<aboutPreset>('abstraction')
    protected isAvatarSpeaking = signal<boolean>(false)

    constructor() {
        this.router.events
			.pipe(
				filter((event): event is NavigationEnd => event instanceof NavigationEnd)
			)
			.subscribe((event: NavigationEnd) => {
				const routesUrl = event.urlAfterRedirects.split('/').filter(String);
				const hasFullViewRoute = ['about']
				const correspond = routesUrl.some(segment => hasFullViewRoute.includes(segment))

				this.view.set(correspond ? 'full' : 'abstraction')
			})
    }

}
