import data from '../data';
import Table from '../Table';

const testTable = new Table(data);
const testSortOrder = ['id', 'id', 'title', 'title', 'year', 'year', 'imdb', 'imdb'];

test('Экземпляр создан с корректными свойствами', () => {
  expect(testTable.data).toEqual(data);
  expect(testTable.container).toBe(null);
  expect(testTable.sortOrder).toEqual(testSortOrder);
  expect(testTable.isAscent).toBe(true);
  expect(testTable.idx).toBe(0);
});

test('Метод checkBinding должен сформировать ошибку', () => {
  testTable.container = null;
  expect(() => testTable.checkBinding()).toThrow(new Error('Table not bind to DOM'));
});
