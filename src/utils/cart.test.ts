import { describe, it, expect } from 'vitest';
import { calcTotal } from './cart';

describe('calcTotal', () => {
  it('把所有价格加起来', () => {
    expect(calcTotal([{ price: 25 }, { price: 12 }, { price: 40 }])).toBe(77);
  });

  it('购物车为空时返回 0', () => {
    expect(calcTotal([])).toBe(0);
  });

  it('能处理小数', () => {
    expect(calcTotal([{ price: 0.1 }, { price: 0.2 }])).toBeCloseTo(0.3);
  });
});