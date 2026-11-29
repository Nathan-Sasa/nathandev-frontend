import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
} from '@angular/common/http';

import { LanguageService } from '../i18n/language.service';

export const languageInterceptor: HttpInterceptorFn = (req, next) => {

    const languageService = inject(LanguageService);

    const language = languageService.language();

    const request = req.clone({
        setHeaders: {
            'Accept-Language': language,
        },
    });

    return next(request);
};