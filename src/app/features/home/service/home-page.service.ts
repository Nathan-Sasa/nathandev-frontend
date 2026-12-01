import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { delay, Observable } from 'rxjs';
import { IHeroContent } from '../models/hero.model';

@Service()
export class HomePageService {

    private readonly http = inject(HttpClient)

    private readonly heroApiUrl = environment.apisUrl.homePageApisUrl.hero

    getHeroResource(): Observable<IHeroContent> {
        return this.http.get<IHeroContent>(this.heroApiUrl)
            // .pipe(delay(8000))
    }
}