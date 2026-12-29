import { _isFinite } from './_setup.js';
import isSymbol from './isSymbol.js';
import tagTester from './_tagTester.js';

var isBigInt = tagTester('BigInt');

// Is a given object a finite number?
export default function isFinite(obj) {
  return !isSymbol(obj) && !isBigInt(obj) && _isFinite(obj) && !isNaN(parseFloat(obj));
}
