import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AppInfo } from '../../../shared/utils/app.info';
import { HeroComponent } from '../components/hero/hero.component';
import { IHeroContent } from '../models/hero.model';
import { HomePageService } from '../service/home-page.service';
import { takeUntil, tap } from 'rxjs';
import { LanguageService } from '../../../core/i18n/language.service';
import { toSignal } from '@angular/core/rxjs-interop'

@Component({
 	imports: [
        HeroComponent
    ],
    selector: 'nth-home',
    styleUrl: './home.component.css',
    templateUrl: './home.component.html',
})
export class HomeComponent {

    private readonly destroyRef = inject(DestroyRef)

    private readonly homePageService = inject(HomePageService)
    private readonly i18n = inject(LanguageService)

	readonly appInfo = AppInfo 

    protected loading = signal<boolean>(true)

    defaultHeroValues = signal<IHeroContent>(<IHeroContent>{})
    
    heroContent = toSignal(this.homePageService.getHeroResource().pipe(tap(() => this.loading.set(false))), {initialValue: this.defaultHeroValues()})
    
    constructor() {
        // this.loadHeroResource()
        this.defaultHeroValues.set({
            bio: {
                name: 'BIKUTA',
                lastName: 'SASA',
                fullName: 'Jonathan BIKUTA SASA',
                pseudo: 'Nathandev',
                salutation: this.i18n.translations().hero.greeting,
                status: 'Disponible pour opportunités',
                bio: this.i18n.translations().hero.description,
                title: this.i18n.translations().hero.role,
                avatar: '/assets/images/avatar/avatar.png'
            } ,
            technologies: [],
            media: []
        })
    }

    loadHeroResource(): void {
        this.homePageService
            .getHeroResource()
            .subscribe({
                next: (res) => {
                    console.log('Home page resource : ',res)
                },
                error: (err) => {
                    console.log('Home page error : ', err)
                }
            })
    }
}

