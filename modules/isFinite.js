import { _isFinite } from './_setup.js';
import isSymbol from './isSymbol.js';
import isBigInt from './isBigInt.js';

// Is a given object a finite number?
export default function isFinite(obj) {
  return !isSymbol(obj) && !isBigInt(obj) && _isFinite(obj) && !isNaN(parseFloat(obj));
}
