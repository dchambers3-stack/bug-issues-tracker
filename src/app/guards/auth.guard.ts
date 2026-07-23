import { inject } from '@angular/core';
import { AuthService } from '../services/auth/auth.service';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.getToken()) {
    return router.createUrlTree(['/login']);
  }

  try {
    await firstValueFrom(authService.me());
    return true;
  } catch {
    authService.clearToken();
    return router.createUrlTree(['/login']);
  }
};
