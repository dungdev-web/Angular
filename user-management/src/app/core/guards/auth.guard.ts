import { CanActivateFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // ✅ Nếu đang chạy trên server, cho phép render
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  // ✅ Trên browser mới kiểm tra login
  if (auth.isLoggedIn()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};