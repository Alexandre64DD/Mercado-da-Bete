
import { describe, it, expect } from 'vitest';

import {
  statusClass,
  statusIcon,
  esc
} from '../logic-core.js';

describe('Testes das funções do Mercado da Bete', () => {

  it('deve identificar um pedido entregue', () => {
    expect(statusClass('Entregue')).toBe('done');
  });

  it('deve identificar um pedido em andamento', () => {
    expect(statusClass('Em andamento')).toBe('progress');
  });

  it('deve identificar um pedido pendente', () => {
    expect(statusClass('Pendente')).toBe('pending');
  });

  it('deve mostrar o símbolo de entrega', () => {
    expect(statusIcon('Entregue')).toBe('✓');
  });

it('símbolo em andamento', () => {
  expect(statusIcon('Em andamento')).toBe('🚚');
});

it('símbolo pendente', () => {
  expect(statusIcon('Pendente')).toBe('⏳');
});

  it('deve proteger textos com caracteres especiais', () => {
    expect(esc('<teste>')).toBe('&lt;teste&gt;');
  });

});
