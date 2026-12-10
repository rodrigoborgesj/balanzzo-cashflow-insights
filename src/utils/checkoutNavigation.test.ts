import { expect, test } from 'bun:test';
import { checkoutLoginPath, checkoutPath } from './checkoutNavigation';

test('mantém o plano escolhido no retorno do login para o checkout', () => {
  const planId = '5ad58c75-5072-4219-af70-3ce8eac01ec0';
  const params = new URL(checkoutLoginPath(planId), 'https://balanzzo.com.br').searchParams;
  expect(params.get('redirect')).toBe(`/checkout?plan=${planId}`);
  expect(params.get('plan')).toBe(planId);
  expect(checkoutPath(planId)).toBe(`/checkout?plan=${planId}`);
});