import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class HomePageService {

    private readonly http = inject(HttpClient)

    private readonly heroApiUrl = environment.apisUrl.homePageApisUrl.hero

    getHeroResource(): Observable<any> {
        return this.http.get<any>(this.heroApiUrl)
    }
}