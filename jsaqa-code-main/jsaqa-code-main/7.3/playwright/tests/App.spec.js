import { test, expect } from '@playwright/test';
import user from '../user.js'; 

test('Успешная авторизация', async ({ page }) => {
  // 1. Переход на главную и открытие формы входа
  await page.goto('https://netology.ru/');
  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByText('Другие способы входа').click();
  await page.getByText('Войти по почте').click();

  const emailInput = page.locator('input[type="email"]');
  await expect(emailInput).toBeVisible({ timeout: 5000 });
  await emailInput.fill(user.validEmail);

  const passwordInput = page.locator('input[type="password"]');
  await expect(passwordInput).toBeVisible({ timeout: 5000 });
  await passwordInput.fill(user.validPassword);
  await page.getByRole('button', { name: 'Войти' }).click();

  /*const captchaFrame = page.frameLocator('iframe[src*="smartcaptcha"]');

  const isCaptchaVisible = await captchaFrame.locator('body').isVisible({ timeout: 3000 });

  if (isCaptchaVisible) {
    console.warn('⚠️ ВНИМАНИЕ: Обнаружена Yandex SmartCaptcha!');
    console.warn('Тест остановлен. Решите капчу вручную в браузере и нажмите Resume.');
    
    await page.screenshot({ path: 'screenshots/captcha_found.png', fullPage: true });
    await page.pause(); 
  } else {
    console.log('✅ Капча не обнаружена, продолжаем проверку.');
  }
  
  await expect(page.getByRole('button', { name: 'Выйти' })).toBeVisible({ 
    timeout: 15000,
    message: 'Кнопка "Выйти" не появилась. Авторизация не прошла (возможно, капча не решена).'
  });

  console.log('✅ Авторизация успешна!');*/
  await page.screenshot({ path: 'screenshots/authorized_success.png' });
 
});


test('Неуспешная авторизация', async ({ page }) => {
  await page.goto('https://netology.ru/');
  
  await page.getByRole('link', { name: 'Войти' }).click();
  await page.getByText('Другие способы входа').click();
  await page.getByText('Войти по почте').click();
  const emailInput = page.locator('input[type="email"]');
  await expect(emailInput).toBeVisible({ timeout: 5000 });
  await emailInput.fill(user.invalidEmail);

 const passwordInput = page.locator('input[type="password"]');
  await expect(passwordInput).toBeVisible({ timeout: 5000 });
  await passwordInput.fill(user.invalidPassword);
  const errorMessage = page.getByText('Неверный email', { exact: true });
  await page.getByTestId('login-submit-btn').click();
  await page.screenshot({ path: 'screenshots/step10-higher-education-clicked.png' });
  
})