import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // ✅ Nếu đang chạy trên server, cho phép render
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  // ✅ Trên browser mới kiểm tra role
  const user = auth.getUser();

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  if (user.role === 'Admin') {
    return true;
  }

  router.navigate(['/users']);
  return false;
};