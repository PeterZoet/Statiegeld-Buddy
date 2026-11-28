import assert from 'node:assert/strict';
import { parseDecimalCents, parseQuantity, calculate } from '../js/core/calculator.js';

const categories=[
 {id:'small',depositCents:15},{id:'large',depositCents:25},{id:'can',depositCents:15},{id:'beer',depositCents:10},{id:'empty',depositCents:150},{id:'full',depositCents:390}
];

assert.equal(parseDecimalCents('12,50'),1250);
assert.equal(parseDecimalCents('12.50'),1250);
assert.equal(parseDecimalCents('-1'),null);
assert.equal(parseQuantity('15'),15);
assert.equal(parseQuantity('-2'),null);

let result=calculate(categories,{small:15,large:2,can:12},1250);
assert.equal(result.depositCents,455);
assert.equal(result.differenceCents,795);

result=calculate(categories,{small:15,large:2,can:12},300);
assert.equal(result.depositCents,455);
assert.equal(result.differenceCents,-155);

result=calculate(categories,{small:20},300);
assert.equal(result.depositCents,300);
assert.equal(result.differenceCents,0);

result=calculate(categories,{},0);
assert.equal(result.depositCents,0);
assert.equal(result.differenceCents,0);

console.log('Calculator tests passed: 5 cases plus currency/quantity validation');
