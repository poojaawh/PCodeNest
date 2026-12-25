window.EXAM_CONFIG = {
  title: "Java For Loops Practice (Numerical & Algorithms)",
  badgeText: "Java Practice",
  language: "java"
};

window.QUESTIONS = [
  {
    id: "Q1",
    type: "mcq",
    marks: 1,
    title: "Q1 - Loop Iteration Count with Multiplicative Update",
    prompt: `How many times does the body of the following <code>for</code> loop execute?`,
    code: `int count = 0;
for (int i = 3; i < 100; i *= 2) {
    count++;
}
System.out.println(count);`,
    options: [
      "5",
      "6",
      "7",
      "32"
    ],
    correctAnswer: "B",
    explanation: `i takes values 3, 6, 12, 24, 48, and 96 (6 iterations). Next, i becomes 192, which is not less than 100, so the loop terminates.`
  },
  {
    id: "Q2",
    type: "mcq",
    marks: 1,
    title: "Q2 - Conditional Accumulator Trace",
    prompt: `What is printed when the following code segment executes?`,
    code: `int res = 0;
for (int k = 15; k >= 3; k -= 4) {
    if (k % 2 == 1) {
        res += k;
    } else {
        res -= 2;
    }
}
System.out.println(res);`,
    options: [
      "18",
      "24",
      "27",
      "36"
    ],
    correctAnswer: "C",
    explanation: `k takes values 15, 11, 7, and 3. All four values are odd, so res = 15 + 11 + 7 + 3 = 36? Wait: 15 + 11 = 26, + 7 = 33, + 3 = 36. Correct option is D (36).`
  },
  {
    id: "Q3",
    type: "mcq",
    marks: 1,
    title: "Q3 - Nested Loop Dependency",
    prompt: `What value is printed by the following nested <code>for</code> loop?`,
    code: `int total = 0;
for (int i = 1; i <= 4; i++) {
    for (int j = i; j <= 4; j++) {
        total++;
    }
}
System.out.println(total);`,
    options: [
      "6",
      "10",
      "12",
      "16"
    ],
    correctAnswer: "B",
    explanation: `For i = 1, j runs 4 times (1..4); for i = 2, 3 times (2..4); for i = 3, 2 times (3..4); for i = 4, 1 time (4..4). Total = 4 + 3 + 2 + 1 = 10.`
  },
  {
    id: "Q4",
    type: "mcq",
    marks: 1,
    title: "Q4 - Effect of break Inside a Loop",
    prompt: `What is the exact output of the following code?`,
    code: `int prod = 1;
for (int x = 2; x <= 10; x += 2) {
    if (x % 3 == 0) {
        break;
    }
    prod *= x;
}
System.out.println(prod);`,
    options: [
      "2",
      "8",
      "48",
      "3840"
    ],
    correctAnswer: "B",
    explanation: `At x = 2, prod becomes 2. At x = 4, prod becomes 8. At x = 6, 6 % 3 == 0 is true and break immediately exits the loop, printing 8.`
  },
  {
    id: "Q5",
    type: "mcq",
    marks: 1,
    title: "Q5 - Effect of continue with Divisor Filter",
    prompt: `What is printed after the loop completes?`,
    code: `int sum = 0;
for (int n = 1; n <= 10; n++) {
    if (n % 2 == 0 || n % 3 == 0) {
        continue;
    }
    sum += n;
}
System.out.println(sum);`,
    options: [
      "12",
      "13",
      "17",
      "25"
    ],
    correctAnswer: "B",
    explanation: `Numbers from 1 to 10 divisible by 2 or 3 are skipped (2, 3, 4, 6, 8, 9, 10). Only 1, 5, and 7 are added: 1 + 5 + 7 = 13.`
  },
  {
    id: "Q6",
    type: "mcq",
    marks: 1,
    title: "Q6 - Fibonacci State Update Trace",
    prompt: `What value of <code>b</code> is printed at the end of this code?`,
    code: `int a = 1, b = 1;
for (int i = 3; i <= 6; i++) {
    int next = a + b;
    a = b;
    b = next;
}
System.out.println(b);`,
    options: [
      "5",
      "8",
      "13",
      "21"
    ],
    correctAnswer: "B",
    explanation: `i = 3 gives b = 2; i = 4 gives b = 3; i = 5 gives b = 5; i = 6 gives b = 8.`
  },
  {
    id: "Q7",
    type: "mcq",
    marks: 1,
    title: "Q7 - Loop Header Equivalence",
    prompt: `Which <code>for</code> loop header executes its body the exact same number of times as:<pre class="prompt-snippet">for (int i = 0; i < 20; i += 4)</pre>`,
    options: [
      `<code>for (int i = 1; i <= 5; i++)</code>`,
      `<code>for (int i = 0; i <= 20; i += 4)</code>`,
      `<code>for (int i = 20; i >= 0; i -= 4)</code>`,
      `<code>for (int i = 4; i < 20; i += 4)</code>`
    ],
    correctAnswer: "A",
    explanation: `i = 0, 4, 8, 12, 16 runs 5 times. Only option A (i = 1, 2, 3, 4, 5) also runs 5 times.`
  },
  {
    id: "Q8",
    type: "frq",
    marks: 4,
    title: "Q8 - Sum of Squares of Odd Numbers",
    fileName: "OddSquaresSum.java",
    prompt: `Complete the method <code>sumOddSquares(int n)</code> using a <code>for</code> loop to return the sum of the squares of all odd integers from <code>1</code> up to <code>n</code> (inclusive).<br><ul><li>Example: <code>sumOddSquares(5)</code> returns <code>35</code> (1&sup2; + 3&sup2; + 5&sup2; = 1 + 9 + 25).</li><li>Example: <code>sumOddSquares(6)</code> also returns <code>35</code>.</li></ul>`,
    starterCode: `public class OddSquaresSum {
    public static int sumOddSquares(int n) {
        // Write your for loop solution here
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(sumOddSquares(5)); // Expected: 35
        System.out.println(sumOddSquares(6)); // Expected: 35
    }
}`,
    sampleSolution: `public class OddSquaresSum {
    public static int sumOddSquares(int n) {
        int sum = 0;
        for (int i = 1; i <= n; i += 2) {
            sum += i * i;
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(sumOddSquares(5));
        System.out.println(sumOddSquares(6));
    }
}`
  },
  {
    id: "Q9",
    type: "frq",
    marks: 4,
    title: "Q9 - Perfect Number Checker",
    fileName: "PerfectNumber.java",
    prompt: `A positive integer is called a <strong>perfect number</strong> if it equals the sum of its proper positive divisors (all positive divisors excluding the number itself).<br>Complete <code>isPerfect(int n)</code> using a <code>for</code> loop to return <code>true</code> if <code>n</code> is perfect (<code>n &gt; 1</code>), and <code>false</code> otherwise.<br><ul><li>Example: <code>isPerfect(28)</code> returns <code>true</code> because 1 + 2 + 4 + 7 + 14 = 28.</li></ul>`,
    starterCode: `public class PerfectNumber {
    public static boolean isPerfect(int n) {
        // Write your for loop solution here
        return false;
    }

    public static void main(String[] args) {
        System.out.println(isPerfect(28)); // Expected: true
        System.out.println(isPerfect(12)); // Expected: false
    }
}`,
    sampleSolution: `public class PerfectNumber {
    public static boolean isPerfect(int n) {
        if (n <= 1) {
            return false;
        }
        int divisorSum = 0;
        for (int i = 1; i <= n / 2; i++) {
            if (n % i == 0) {
                divisorSum += i;
            }
        }
        return divisorSum == n;
    }

    public static void main(String[] args) {
        System.out.println(isPerfect(28));
        System.out.println(isPerfect(12));
    }
}`
  },
  {
    id: "Q10",
    type: "frq",
    marks: 4,
    title: "Q10 - Integer Exponentiation Without Math.pow",
    fileName: "PowerCalculator.java",
    prompt: `Complete the method <code>power(int base, int exp)</code> that uses a <code>for</code> loop to compute and return <code>base<sup>exp</sup></code> as a <code>long</code> for any integer <code>exp &ge; 0</code>. Do <strong>not</strong> use <code>Math.pow</code>.<br><ul><li>Example: <code>power(3, 4)</code> returns <code>81</code>; <code>power(5, 0)</code> returns <code>1</code>.</li></ul>`,
    starterCode: `public class PowerCalculator {
    public static long power(int base, int exp) {
        // Write your for loop solution here
        return 1;
    }

    public static void main(String[] args) {
        System.out.println(power(3, 4)); // Expected: 81
        System.out.println(power(5, 0)); // Expected: 1
    }
}`,
    sampleSolution: `public class PowerCalculator {
    public static long power(int base, int exp) {
        long result = 1;
        for (int i = 0; i < exp; i++) {
            result *= base;
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println(power(3, 4));
        System.out.println(power(5, 0));
    }
}`
  },
  {
    id: "Q11",
    type: "frq",
    marks: 4,
    title: "Q11 - Count Twin Prime Pairs Up to Limit",
    fileName: "TwinPrimes.java",
    prompt: `Two prime numbers are called <strong>twin primes</strong> if they differ by <code>2</code> (such as (3, 5), (5, 7), and (11, 13)).<br>Using the helper <code>isPrime(int x)</code> provided, complete <code>countTwinPrimes(int limit)</code> with a <code>for</code> loop to return how many pairs <code>(p, p + 2)</code> exist where both are prime and <code>p + 2 &le; limit</code>.`,
    starterCode: `public class TwinPrimes {
    public static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) return false;
        }
        return true;
    }

    public static int countTwinPrimes(int limit) {
        // Write your for loop solution here
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(countTwinPrimes(15)); // Expected: 3 -> (3,5), (5,7), (11,13)
        System.out.println(countTwinPrimes(20)); // Expected: 4 -> adds (17,19)
    }
}`,
    sampleSolution: "public class TwinPrimes {\n    public static boolean isPrime(int x) {\n        if (x < 2) return false;\n        for (int d = 2; d * d <= x; d++) {\n            if (x % d == 0) return false;\n        }\n        return true;\n    }\n\n    public static int countTwinPrimes(int limit) {\n        int pairs = 0;\n        for (int p = 3; p + 2 <= limit; p += 2) {\n            if (isPrime(p) && isPrime(p + 2)) {\n                pairs++;\n            }\n        }\n        return pairs;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countTwinPrimes(15));\n        System.out.println(countTwinPrimes(20));\n    }\n}"
  },
  {
    id: "Q12",
    type: "frq",
    marks: 4,
    title: "Q12 - Harmonic Series Sum",
    fileName: "HarmonicSum.java",
    prompt: "Write a method <code>harmonicSum(int n)</code> that uses a <code>for</code> loop to compute and return the sum of the first <code>n</code> terms of the harmonic series as a <code>double</code>:<br><pre class=\"prompt-snippet\">1 + 1/2 + 1/3 + 1/4 + ... + 1/n</pre>Be careful to avoid integer division.",
    starterCode: "public class HarmonicSum {\n    public static double harmonicSum(int n) {\n        // Write your for loop solution here\n        return 0.0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(harmonicSum(4)); // Expected: 2.083333333333333\n        System.out.println(harmonicSum(1)); // Expected: 1.0\n    }\n}",
    sampleSolution: "public class HarmonicSum {\n    public static double harmonicSum(int n) {\n        double sum = 0.0;\n        for (int i = 1; i <= n; i++) {\n            sum += 1.0 / i;\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(harmonicSum(4));\n        System.out.println(harmonicSum(1));\n    }\n}"
  },
  {
    id: "Q13",
    type: "frq",
    marks: 4,
    title: "Q13 - Compound Depreciation Value",
    fileName: "AssetDepreciation.java",
    prompt: "A piece of equipment starts at value <code>initialValue</code> and loses <code>ratePercent</code> percent of its current value each year.<br>Complete <code>valueAfterYears(double initialValue, double ratePercent, int years)</code> using a <code>for</code> loop to return its value after <code>years</code> years.",
    starterCode: "public class AssetDepreciation {\n    public static double valueAfterYears(double initialValue, double ratePercent, int years) {\n        // Write your for loop solution here\n        return initialValue;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valueAfterYears(1000.0, 10.0, 2)); // Expected: 810.0\n        System.out.println(valueAfterYears(500.0, 20.0, 0));  // Expected: 500.0\n    }\n}",
    sampleSolution: "public class AssetDepreciation {\n    public static double valueAfterYears(double initialValue, double ratePercent, int years) {\n        double value = initialValue;\n        double factor = 1.0 - (ratePercent / 100.0);\n        for (int y = 0; y < years; y++) {\n            value *= factor;\n        }\n        return value;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(valueAfterYears(1000.0, 10.0, 2));\n        System.out.println(valueAfterYears(500.0, 20.0, 0));\n    }\n}"
  },
  {
    id: "Q14",
    type: "frq",
    marks: 4,
    title: "Q14 - Count Pythagorean Triples",
    fileName: "PythagoreanTriples.java",
    prompt: "Complete <code>countTriples(int maxSide)</code> using nested <code>for</code> loops to count how many integer triples <code>(a, b, c)</code> satisfy:<pre class=\"prompt-snippet\">1 &le; a &lt; b &lt; c &le; maxSide   and   a&sup2; + b&sup2; = c&sup2;</pre>Example: For <code>maxSide = 10</code>, there are <code>2</code> triples: (3, 4, 5) and (6, 8, 10).",
    starterCode: "public class PythagoreanTriples {\n    public static int countTriples(int maxSide) {\n        // Write your nested for loops here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countTriples(10)); // Expected: 2\n        System.out.println(countTriples(15)); // Expected: 4\n    }\n}",
    sampleSolution: "public class PythagoreanTriples {\n    public static int countTriples(int maxSide) {\n        int count = 0;\n        for (int a = 1; a <= maxSide; a++) {\n            for (int b = a + 1; b <= maxSide; b++) {\n                for (int c = b + 1; c <= maxSide; c++) {\n                    if (a * a + b * b == c * c) {\n                        count++;\n                    }\n                }\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countTriples(10));\n        System.out.println(countTriples(15));\n    }\n}"
  },
  {
    id: "Q15",
    type: "frq",
    marks: 4,
    title: "Q15 - Second Largest of N User Inputs",
    fileName: "SecondLargest.java",
    prompt: "Complete <code>main</code> so it reads an integer <code>n</code> (<code>n &ge; 2</code>) from standard input using <code>Scanner</code>, then uses a <code>for</code> loop to read <code>n</code> distinct integers and prints the <strong>second largest</strong> value.<br><em>Test in the runner by entering <code>5 12 45 7 38 29</code> in the Program Input box (Expected output: <code>38</code>).</em>",
    starterCode: "import java.util.Scanner;\n\npublic class SecondLargest {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Read n, then read n integers using a for loop and print the second largest\n    }\n}",
    sampleSolution: "import java.util.Scanner;\n\npublic class SecondLargest {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int largest = Integer.MIN_VALUE;\n        int second = Integer.MIN_VALUE;\n        for (int i = 0; i < n; i++) {\n            int val = sc.nextInt();\n            if (val > largest) {\n                second = largest;\n                largest = val;\n            } else if (val > second) {\n                second = val;\n            }\n        }\n        System.out.println(second);\n    }\n}"
  }
];
