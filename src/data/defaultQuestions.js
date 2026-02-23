const DEFAULT_QUESTIONS = [
  {
    id: 'Q1',
    title: 'Factorial Logic Error',
    difficulty: 'Easy',
    description: 'Calculate 5! (factorial of 5). Expected result is 120, but the program outputs 1. Find and fix the bug in the loop condition.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 5, fact = 1, i;

    for (i = 1; i > n; i++) {
        fact = fact * i;
    }

    printf("Factorial of %d is: %d", n, fact);
    return 0;
}`,
    expectedOutput: 'Factorial of 5 is: 120',
    hint: 'The loop condition determines when the loop body executes. When is i > n true at the start?',
    bugPatterns: ['i > n'],
    fixPatterns: ['i <= n', 'i<=n']
  },
  {
    id: 'Q2',
    title: 'Array Sum Error',
    difficulty: 'Easy',
    description: 'Sum all elements of array {1,2,3,4,5}. Expected output is 15, but program gives 5. Fix the accumulation bug.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int sum = 0, i;

    for (i = 0; i < 5; i++) {
        sum = arr[i];
    }

    printf("Sum is: %d", sum);
    return 0;
}`,
    expectedOutput: 'Sum is: 15',
    hint: 'How should you add a value to an existing variable? Assignment vs accumulation.',
    bugPatterns: ['sum = arr[i]'],
    fixPatterns: ['sum += arr[i]', 'sum+=arr[i]', 'sum = sum + arr[i]', 'sum = sum+arr[i]']
  },
  {
    id: 'Q3',
    title: 'String Length Bug',
    difficulty: 'Easy',
    description: 'Count the length of "Hello" manually. Expected: 5, but program outputs 0. Fix the while loop condition.',
    errorCode: `#include <stdio.h>

int main() {
    char str[] = "Hello";
    int len = 0;

    while (str[len] == '\\0') {
        len++;
    }

    printf("Length: %d", len);
    return 0;
}`,
    expectedOutput: 'Length: 5',
    hint: 'The loop should continue WHILE the character is NOT the null terminator.',
    bugPatterns: ["str[len] == '\\\\0'"],
    fixPatterns: ["str[len] != '\\\\0'", "str[len]!='\\\\0'"]
  },
  {
    id: 'Q4',
    title: 'Fibonacci Series Bug',
    difficulty: 'Medium',
    description: 'Print first 6 Fibonacci numbers: 0 1 1 2 3 5. The formula computing the next number is wrong.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 6, a = 0, b = 1, next, i;

    printf("%d %d ", a, b);
    for (i = 2; i < n; i++) {
        next = a - b;
        a = b;
        b = next;
        printf("%d ", next);
    }
    return 0;
}`,
    expectedOutput: '0 1 1 2 3 5',
    hint: 'Fibonacci: each number is the SUM of the previous two, not the difference.',
    bugPatterns: ['a - b'],
    fixPatterns: ['a + b', 'a+b', 'b + a', 'b+a']
  },
  {
    id: 'Q5',
    title: 'Prime Number Check',
    difficulty: 'Medium',
    description: 'Check if 7 is prime. Expected: "7 is prime", but program says "not prime". The divisibility check is inverted.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 7, i, isPrime = 1;

    for (i = 2; i < n; i++) {
        if (n % i != 0) {
            isPrime = 0;
            break;
        }
    }

    if (isPrime)
        printf("%d is prime", n);
    else
        printf("%d is not prime", n);
    return 0;
}`,
    expectedOutput: '7 is prime',
    hint: 'A number is NOT prime if it IS divisible (remainder == 0). Check the condition.',
    bugPatterns: ['n % i != 0'],
    fixPatterns: ['n % i == 0', 'n%i==0', 'n%i == 0', 'n % i==0']
  },
  {
    id: 'Q6',
    title: 'Reverse Array Bug',
    difficulty: 'Medium',
    description: 'Reverse {1,2,3,4,5} to get {5,4,3,2,1}. The index calculation during swap is off by one.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int n = 5, i, temp;

    for (i = 0; i < n / 2; i++) {
        temp = arr[i];
        arr[i] = arr[n - i];
        arr[n - i] = temp;
    }

    for (i = 0; i < n; i++)
        printf("%d ", arr[i]);
    return 0;
}`,
    expectedOutput: '5 4 3 2 1',
    hint: 'Array indices go from 0 to n-1. What is arr[n]?',
    bugPatterns: ['arr[n - i]'],
    fixPatterns: ['arr[n - 1 - i]', 'arr[n-1-i]', 'arr[n -1 - i]']
  },
  {
    id: 'Q7',
    title: 'Count Digits Bug',
    difficulty: 'Easy',
    description: 'Count digits in 12345. Expected: 5, but program runs infinitely. The number reduction is wrong.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 12345, count = 0;

    while (n != 0) {
        count++;
        n = n * 10;
    }

    printf("Digits: %d", count);
    return 0;
}`,
    expectedOutput: 'Digits: 5',
    hint: 'To remove digits one by one, should you multiply or divide?',
    bugPatterns: ['n * 10', 'n*10'],
    fixPatterns: ['n / 10', 'n/10', 'n /10', 'n/ 10']
  },
  {
    id: 'Q8',
    title: 'Power Calculation Bug',
    difficulty: 'Medium',
    description: 'Calculate 2^5 = 32. The result computation uses the wrong operation.',
    errorCode: `#include <stdio.h>

int main() {
    int base = 2, exp = 5;
    int result = 1, i;

    for (i = 0; i < exp; i++) {
        result = result + base;
    }

    printf("%d^%d = %d", base, exp, result);
    return 0;
}`,
    expectedOutput: '2^5 = 32',
    hint: 'Power means repeated multiplication, not repeated addition.',
    bugPatterns: ['result + base', 'result+base'],
    fixPatterns: ['result * base', 'result*base', 'result *= base', 'result*=base']
  },
  {
    id: 'Q9',
    title: 'Find Maximum Element',
    difficulty: 'Easy',
    description: 'Find the max in {3, 7, 2, 8, 1}. Expected: 8, but program gives wrong result. The comparison is inverted.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {3, 7, 2, 8, 1};
    int n = 5, max = arr[0], i;

    for (i = 1; i < n; i++) {
        if (arr[i] < max) {
            max = arr[i];
        }
    }

    printf("Max: %d", max);
    return 0;
}`,
    expectedOutput: 'Max: 8',
    hint: 'To find the maximum, you update when the current element is GREATER than max.',
    bugPatterns: ['arr[i] < max'],
    fixPatterns: ['arr[i] > max', 'arr[i]>max', 'arr[i] >= max']
  },
  {
    id: 'Q10',
    title: 'Swap Variables Bug',
    difficulty: 'Easy',
    description: 'Swap a=10 and b=20 using a temp variable. Expected: a=20, b=10. The final assignment is wrong.',
    errorCode: `#include <stdio.h>

int main() {
    int a = 10, b = 20, temp;

    temp = a;
    a = b;
    b = b;

    printf("a = %d, b = %d", a, b);
    return 0;
}`,
    expectedOutput: 'a = 20, b = 10',
    hint: 'After storing a in temp and copying b to a, what should b get?',
    bugPatterns: ['b = b'],
    fixPatterns: ['b = temp', 'b=temp']
  },
  {
    id: 'Q11',
    title: 'Multiple Bugs: Average Calculation',
    difficulty: 'Medium',
    description: 'Calculate average of {10, 20, 30}. Expected: 20. This question has TWO bugs: sum logic AND integer division. Fix both to pass.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30};
    int sum = 0, avg, i;

    for (i = 0; i < 3; i++) {
        sum = arr[i];
    }

    avg = sum / 3;
    printf("Average: %d", avg);
    return 0;
}`,
    expectedOutput: 'Average: 20',
    hint: 'Bug 1: Use += to accumulate, not = to replace. Bug 2: Cast to float for correct division: (float)sum/3',
    bugPatterns: ['sum = arr[i]', 'sum / 3'],
    fixPatterns: ['sum += arr[i]', 'sum+=arr[i]', '(float)sum / 3', '(float)sum/3', 'sum / 3.0']
  },
  {
    id: 'Q12',
    title: 'Factorial with Hidden Tests',
    difficulty: 'Medium',
    description: 'Read a number n from input and print its factorial. Fix the loop condition bug. Your solution will be tested against multiple inputs — make sure the logic is truly correct!',
    errorCode: `#include <stdio.h>

int main() {
    int n, fact = 1, i;
    scanf("%d", &n);

    for (i = 1; i > n; i++) {
        fact = fact * i;
    }

    printf("Factorial of %d is: %d", n, fact);
    return 0;
}`,
    expectedOutput: 'Factorial of 5 is: 120',
    hint: 'The loop should continue WHILE i is less than or equal to n.',
    bugPatterns: ['i > n'],
    fixPatterns: ['i <= n', 'i<=n'],
    testCases: [
      { input: '5', expectedOutput: 'Factorial of 5 is: 120', hidden: false },
      { input: '4', expectedOutput: 'Factorial of 4 is: 24', hidden: true },
      { input: '1', expectedOutput: 'Factorial of 1 is: 1', hidden: true },
    ]
  },
  {
    id: 'Q14',
    title: 'Even/Odd Counter Bug',
    difficulty: 'Easy',
    description: 'Count even and odd numbers in {1,2,3,4,5}. Expected: Even: 2, Odd: 3. The even check condition is inverted.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {1, 2, 3, 4, 5};
    int even = 0, odd = 0, i;

    for (i = 0; i < 5; i++) {
        if (arr[i] % 2 != 0)
            even++;
        else
            odd++;
    }

    printf("Even: %d, Odd: %d", even, odd);
    return 0;
}`,
    expectedOutput: 'Even: 2, Odd: 3',
    hint: 'A number is even when the remainder after dividing by 2 IS zero, not when it is NOT zero.',
    bugPatterns: ['% 2 != 0', '%2!=0', '% 2!= 0', '%2 != 0'],
    fixPatterns: ['% 2 == 0', '%2==0', '% 2== 0', '%2 == 0']
  },
  {
    id: 'Q15',
    title: 'Bubble Sort Direction Bug',
    difficulty: 'Medium',
    description: 'Sort {5,3,8,1,2} in ascending order. Expected: 1 2 3 5 8. The comparison is flipped, sorting in the wrong direction.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {5, 3, 8, 1, 2};
    int n = 5, i, j, temp;

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - i - 1; j++) {
            if (arr[j] < arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    for (i = 0; i < n; i++)
        printf("%d ", arr[i]);
    return 0;
}`,
    expectedOutput: '1 2 3 5 8',
    hint: 'To sort ascending, swap when the LEFT element is GREATER than the right. Not less.',
    bugPatterns: ['arr[j] < arr[j + 1]', 'arr[j]<arr[j+1]', 'arr[j]< arr[j+1]'],
    fixPatterns: ['arr[j] > arr[j + 1]', 'arr[j]>arr[j+1]', 'arr[j]> arr[j+1]']
  },
  {
    id: 'Q16',
    title: 'Palindrome Index Bug',
    difficulty: 'Medium',
    description: 'Check if "madam" is a palindrome. Expected: "madam is a palindrome". The index used for mirror comparison is off by one.',
    errorCode: `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "madam";
    int len = strlen(str);
    int isPalin = 1, i;

    for (i = 0; i < len / 2; i++) {
        if (str[i] != str[len - i]) {
            isPalin = 0;
            break;
        }
    }

    if (isPalin)
        printf("madam is a palindrome");
    else
        printf("madam is not a palindrome");
    return 0;
}`,
    expectedOutput: 'madam is a palindrome',
    hint: 'Array indices go from 0 to len-1. The mirror of index i is len-1-i, not len-i.',
    bugPatterns: ['str[len - i]', 'str[len-i]'],
    fixPatterns: ['str[len - 1 - i]', 'str[len-1-i]', 'str[len -1 - i]']
  },
  {
    id: 'Q17',
    title: 'GCD Wrong Operation',
    difficulty: 'Medium',
    description: 'Find GCD of 48 and 18 using subtraction method. Expected: GCD: 6. The subtraction is accidentally an addition, causing an infinite loop.',
    errorCode: `#include <stdio.h>

int main() {
    int a = 48, b = 18;

    while (a != b) {
        if (a > b)
            a = a + b;
        else
            b = b - a;
    }

    printf("GCD: %d", a);
    return 0;
}`,
    expectedOutput: 'GCD: 6',
    hint: 'Euclidean GCD by subtraction: always subtract the smaller from the larger. Not add.',
    bugPatterns: ['a = a + b', 'a=a+b', 'a= a+b', 'a =a+b'],
    fixPatterns: ['a = a - b', 'a=a-b', 'a -= b', 'a-=b']
  },
  {
    id: 'Q18',
    title: 'Recursive Power Bug',
    difficulty: 'Medium',
    description: 'Calculate 2^8 = 256 using recursion. Expected: "2^8 = 256". The recursive step uses addition instead of multiplication.',
    errorCode: `#include <stdio.h>

int power(int base, int exp) {
    if (exp == 0)
        return 1;
    return base + power(base, exp - 1);
}

int main() {
    printf("2^8 = %d", power(2, 8));
    return 0;
}`,
    expectedOutput: '2^8 = 256',
    hint: 'Exponentiation is repeated MULTIPLICATION, not repeated addition. base^n = base * base^(n-1).',
    bugPatterns: ['base + power', 'base+power'],
    fixPatterns: ['base * power', 'base*power']
  },
  {
    id: 'Q19',
    title: 'Count Positive Numbers Bug',
    difficulty: 'Easy',
    description: 'Count positive numbers in {3,-1,5,-2,7,0,2}. Expected: Positive: 4. Zero is NOT positive, but the condition includes it.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {3, -1, 5, -2, 7, 0, 2};
    int count = 0, i;

    for (i = 0; i < 7; i++) {
        if (arr[i] >= 0)
            count++;
    }

    printf("Positive: %d", count);
    return 0;
}`,
    expectedOutput: 'Positive: 4',
    hint: 'Zero is neither positive nor negative. Use strictly greater than zero.',
    bugPatterns: ['arr[i] >= 0', 'arr[i]>=0'],
    fixPatterns: ['arr[i] > 0', 'arr[i]>0']
  },
  {
    id: 'Q20',
    title: 'Temperature Conversion Bug',
    difficulty: 'Easy',
    description: 'Convert 100°C to Fahrenheit. F = (C × 9/5) + 32. Expected: "100.0 C = 212.0 F". The constant in the formula is wrong.',
    errorCode: `#include <stdio.h>

int main() {
    float celsius = 100.0;
    float fahrenheit = (celsius * 9 / 5) + 22;

    printf("%.1f C = %.1f F", celsius, fahrenheit);
    return 0;
}`,
    expectedOutput: '100.0 C = 212.0 F',
    hint: 'The Fahrenheit formula adds 32, not 22.',
    bugPatterns: [') + 22', ')+22', ') +22'],
    fixPatterns: [') + 32', ')+32', ') +32']
  },
  {
    id: 'Q21',
    title: 'Armstrong Number Bug',
    difficulty: 'Medium',
    description: 'Check if 153 is an Armstrong number (1³+5³+3³=153). Expected: "153 is Armstrong". The digit is squared instead of cubed.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 153, original = n, sum = 0, digit;

    while (n != 0) {
        digit = n % 10;
        sum += digit * digit;
        n /= 10;
    }

    if (sum == original)
        printf("%d is Armstrong", original);
    else
        printf("%d is not Armstrong", original);
    return 0;
}`,
    expectedOutput: '153 is Armstrong',
    hint: 'Armstrong numbers use the CUBE of each digit (digit³ = digit × digit × digit), not the square.',
    bugPatterns: ['sum += digit * digit;', 'sum+=digit*digit;'],
    fixPatterns: ['digit * digit * digit', 'digit*digit*digit']
  },
  {
    id: 'Q22',
    title: 'Sum of Squares Bug',
    difficulty: 'Easy',
    description: 'Find sum of squares of 1 to 4: 1²+2²+3²+4² = 30. Expected: "Sum of squares: 30". The code adds instead of multiplying.',
    errorCode: `#include <stdio.h>

int main() {
    int n = 4, sum = 0, i;

    for (i = 1; i <= n; i++) {
        sum += i + i;
    }

    printf("Sum of squares: %d", sum);
    return 0;
}`,
    expectedOutput: 'Sum of squares: 30',
    hint: 'i squared means i × i, not i + i (which is just 2×i).',
    bugPatterns: ['sum += i + i', 'sum+=i+i', 'sum += i+i'],
    fixPatterns: ['sum += i * i', 'sum+=i*i', 'sum += i*i', 'sum+=i * i']
  },
  {
    id: 'Q23',
    title: 'Find Minimum Element Bug',
    difficulty: 'Easy',
    description: 'Find minimum of {3,7,2,8,1}. Expected: Min: 1. The comparison is inverted so it finds the maximum instead.',
    errorCode: `#include <stdio.h>

int main() {
    int arr[] = {3, 7, 2, 8, 1};
    int n = 5, min = arr[0], i;

    for (i = 1; i < n; i++) {
        if (arr[i] > min) {
            min = arr[i];
        }
    }

    printf("Min: %d", min);
    return 0;
}`,
    expectedOutput: 'Min: 1',
    hint: 'To find the minimum, update when the current element is LESS than the current min.',
    bugPatterns: ['arr[i] > min', 'arr[i]>min'],
    fixPatterns: ['arr[i] < min', 'arr[i]<min']
  },
  {
    id: 'Q24',
    title: 'Find Max from Input (Hidden)',
    difficulty: 'Hard',
    description: 'Read n numbers and print the maximum. Expected: Max: 8 for input "5\\n3 7 2 8 1". The comparison is inverted — fix it. Hidden tests will verify your logic with different inputs!',
    errorCode: `#include <stdio.h>

int main() {
    int n, i, x, max;
    scanf("%d", &n);
    scanf("%d", &max);

    for (i = 1; i < n; i++) {
        scanf("%d", &x);
        if (x < max)
            max = x;
    }

    printf("Max: %d", max);
    return 0;
}`,
    expectedOutput: 'Max: 8',
    hint: 'Update max when the new value is GREATER than the current max, not less.',
    bugPatterns: ['x < max', 'x<max'],
    fixPatterns: ['x > max', 'x>max'],
    testCases: [
      { input: '5\n3 7 2 8 1', expectedOutput: 'Max: 8', hidden: false },
      { input: '3\n10 5 20', expectedOutput: 'Max: 20', hidden: true },
      { input: '4\n-1 -5 -2 -3', expectedOutput: 'Max: -1', hidden: true },
    ]
  },
  {
    id: 'Q13',
    title: 'Sum of N Numbers (Hidden Tests)',
    difficulty: 'Hard',
    description: 'Read n, then read n integers and print their sum. The loop has an off-by-one error. Your fix is tested against hidden inputs — no hardcoding!',
    errorCode: `#include <stdio.h>

int main() {
    int n, sum = 0, x, i;
    scanf("%d", &n);

    for (i = 0; i < n - 1; i++) {
        scanf("%d", &x);
        sum += x;
    }

    printf("Sum: %d", sum);
    return 0;
}`,
    expectedOutput: 'Sum: 15',
    hint: 'The loop runs one too few times. Change the condition so all n numbers are read.',
    bugPatterns: ['i < n - 1', 'i<n-1', 'i < n-1'],
    fixPatterns: ['i < n', 'i<=n-1', 'i <= n - 1'],
    testCases: [
      { input: '5\n1 2 3 4 5', expectedOutput: 'Sum: 15', hidden: false },
      { input: '3\n10 20 30', expectedOutput: 'Sum: 60', hidden: true },
      { input: '4\n5 5 5 5', expectedOutput: 'Sum: 20', hidden: true },
    ]
  }
];

export default DEFAULT_QUESTIONS;
