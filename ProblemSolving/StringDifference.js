'use strict';
process.stdin.resume();
process.stdin.setEncoding('utf-8');
let inputString = '';
let currentLine = 0;
process.stdin.on('data', function(inputStdin) {
    inputString += inputStdin;
});
process.stdin.on('end', function() {
    inputString = inputString.split('\n');
    main();
});
function readLine() {
    return inputString[currentLine++];
} 
function getRemovableIndices(str1, str2) {
    const result = [];
    const n1 = str1.length;
    const n2 = str2.length;
     const isSubsequence = (s1, s2) => {
        let i = 0; 
        let j = 0; 
        while (i < s1.length && j < s2.length) {
            if (s1[i] === s2[j]) {
                j++;
            }
            i++;
        }
        return j === s2.length;
    };
    const isEqual = (s1, s2) => {
        return s1 === s2;
    };
    for (let i = 0; i < n1; i++) {
        const tempStr1 = str1.substring(0, i) + str1.substring(i + 1);
        if (isEqual(tempStr1, str2)) {
            result.push(i);
        }
    }
    if (result.length === 0) { 
        return [-1];
    }
    return result;
}
function main() {
    const str1 = readLine();
    const str2 = readLine();
    const result = getRemovableIndices(str1, str2);
    process.stdout.write(result.join('\n') + '\n');
}

