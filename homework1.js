'number' + 3 + 3 // number33 => concatenation

null + 3 // 3 => null it's 0 then math: 0 + 3

5 && "qwerty" // qwerty => 5 it's true, qwerty it's trur, when we have && (and) return will be last true or first false, in this case last true

+'40' + +'2' + "hillel"; // 42hillel => + befor string =number, then math 40 +2, then concatenation

'10' - 5 === 6; // false => when '-', js try convert string to number '10' = 10, then math 10 - 5 = 5, then 5 is not equal to 6

true + false //1 => when '+', js convert bool in number true = 1, false = 0, 1 + 0 = 1

'4px' - 3 //NaN => when '-', js try convert string to number '4px' = NaN, then NaN - 3 = NaN

'4' - 3 //1 => when '-', js try convert string to number '4' = 4, then 4 - 3 = 1

'6' + 3 ** 0 // 61 => first as in math js count 3 ** 0 = 1, then concatenation '6' + 1 = 61

12 / '6' // 2 => when '/', js try convert string to number '6' = 6, then math 12 / 6 = 2

'10' + (5 === 6) //10false => first () comparing 5 and 6 by both value and type and it will be false, then '10' + 'false' concatenation

null == ''// false => when '==', null це щось існуюче але поки без визначеного значення, а '' це пуста строка , тому вони не рівні

3 ** (9 / 3) //27 => clear math, first in () 9 / 3 = 3, then 3 ** 3 ( 3 у 3 степені)

!!'false' == !!'true' //true => A non-empty string is always truthy in JavaScript. So both 'false' and 'true' are truthy values, which means !!'false' = true and !!'true' = true. ! say No true -> false, second ! one more conver No false -> true. Finally, true == true gives true

0 || '0' && 1 //1 => Logical AND (&&) has high prio then Logical OR (||), '0' -> A non-empty string is always truthy, if first value truthy with && result will be second value, it means 1, then 0 (false statement) OR 1, when 'OR' and first value false, result secont value = 1

(+null == false) < 1 // false => Unary plus convert null in number 0, 0 == false it's true becouse false it's 0, true it's 1 -> 1 < 1 it's false

false && true || true // true => Logical AND (&&) has high prio then Logical OR (||), when && return first false or last true, in this case first false, then false || true, when || return first true or last false, in this case it's will be first true

false && (false || true) //false => prio in (), when || return the first true or last false, in this case it's will be first true, then false && true, when && return first false or last true, in this case it's will be first false

(+null == false) < 1 ** 5 // false => Unary plus convert null in number 0, 0 == false it's true becouse false it's 0, true it's 1, then 1 ** 5 = 1, 1 < 1 it's false