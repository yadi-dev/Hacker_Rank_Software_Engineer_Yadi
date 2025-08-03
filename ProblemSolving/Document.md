# String Difference
Finds the index of a character that can be removed from a string to make it equal to the target string.

## Problem
Given two strings, `str1` and `str2`, find all the indexes of characters in `str1` that, if removed, would make `str1` identical to `str2`.

## Example
- If `str1` = "abcde" and `str2` = "abde", then the output is `[2]` because removing the character 'c' (at index 2) makes `str1` become "abde".
- If `str1` = "hello" and `str2` = "helo", then the output is `[2, 3]` because removing the character 'l' at index 2 or 'l' at index 3 would result in "helo".
- If `str1` = "test" and `str2` = "tess", then the output is `[-1]` because no characters can be removed to make `str1` equal to `str2`.

### Code Structure
The core function `getRemovableIndices(str1, str2)` iterates through each character of `str1`. On each iteration, the function creates a copy of `str1` with one character removed and compares it to `str2`. If the two strings match, the index of the removed character is stored. If no index is found, the program returns `[-1]`.