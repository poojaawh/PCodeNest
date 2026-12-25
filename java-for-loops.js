window.EXAM_CONFIG = {
  title: "Java For Loops Practice",
  badgeText: "Java Practice",
  language: "java"
};

window.QUESTIONS = [
  {
    id: "Q1",
    type: "mcq",
    marks: 1,
    title: "Q1 - Iteration Count with Step Size",
    prompt: "How many times does the loop body execute in the following Java code?",
    code: "for (int i = 2; i <= 14; i += 3) {\n    System.out.print(i + \" \");\n}",
    options: [
      "4 times",
      "5 times",
      "6 times",
      "12 times"
    ],
    correctAnswer: "B",
    explanation: "i takes values 2, 5, 8, 11, and 14 (5 iterations). When i becomes 17, i <= 14 is false and the loop stops."
  },
  {
    id: "Q2",
    type: "mcq",
    marks: 1,
    title: "Q2 - Reverse Countdown Loop Output",
    prompt: "What is printed to the console when this code runs?",
    code: "int total = 0;\nfor (int k = 10; k > 2; k -= 3) {\n    total += k;\n}\nSystem.out.println(total);",
    options: [
      "17",
      "21",
      "22",
      "24"
    ],
    correctAnswer: "B",
    explanation: "k takes values 10, 7, and 4 (1 is not > 2). Therefore total = 10 + 7 + 4 = 21."
  },
  {
    id: "Q3",
    type: "mcq",
    marks: 1,
    title: "Q3 - Off-by-One Boundary Analysis",
    prompt: "Which loop header will visit every valid index of a <code>String str</code> from last character to first?",
    options: [
      "<code>for (int i = str.length(); i >= 0; i--)</code>",
      "<code>for (int i = str.length() - 1; i > 0; i--)</code>",
      "<code>for (int i = str.length() - 1; i >= 0; i--)</code>",
      "<code>for (int i = 0; i <= str.length(); i++)</code>"
    ],
    correctAnswer: "C",
    explanation: "Valid indices of a String run from 0 up to str.length() - 1 inclusive, so starting at str.length() - 1 and continuing while i >= 0 visits every character without StringIndexOutOfBoundsException."
  },
  {
    id: "Q4",
    type: "mcq",
    marks: 1,
    title: "Q4 - Nested For Loop Execution Count",
    prompt: "How many asterisks (<code>*</code>) are printed by the following nested loop?",
    code: "for (int row = 1; row <= 4; row++) {\n    for (int col = 1; col <= row; col++) {\n        System.out.print(\"*\");\n    }\n}",
    options: [
      "4",
      "8",
      "10",
      "16"
    ],
    correctAnswer: "C",
    explanation: "The inner loop runs 1 time for row 1, 2 times for row 2, 3 times for row 3, and 4 times for row 4: 1 + 2 + 3 + 4 = 10 asterisks."
  },
  {
    id: "Q5",
    type: "mcq",
    marks: 1,
    title: "Q5 - Continue Statement Inside a For Loop",
    prompt: "What is the exact output of the following code?",
    code: "int sum = 0;\nfor (int i = 1; i <= 6; i++) {\n    if (i % 2 == 0) {\n        continue;\n    }\n    sum += i;\n}\nSystem.out.println(sum);",
    options: [
      "9",
      "12",
      "15",
      "21"
    ],
    correctAnswer: "A",
    explanation: "continue skips even numbers (2, 4, 6) and jumps directly to i++. Only odd numbers 1, 3, and 5 are added: 1 + 3 + 5 = 9."
  },
  {
    id: "Q6",
    type: "mcq",
    marks: 1,
    title: "Q6 - String Builder Loop Trace",
    prompt: "What does the following code print?",
    code: "String s = \"JAVA\";\nString out = \"\";\nfor (int i = 0; i < s.length(); i += 2) {\n    out = s.substring(i, i + 1) + out;\n}\nSystem.out.println(out);",
    options: [
      "JV",
      "VJ",
      "AA",
      "AVAJ"
    ],
    correctAnswer: "B",
    explanation: "At i = 0, out becomes \"J\" + \"\" = \"J\". At i = 2, out becomes \"V\" + \"J\" = \"VJ\"."
  },
  {
    id: "Q7",
    type: "mcq",
    marks: 1,
    title: "Q7 - Loop Variable Scope",
    prompt: "What happens when the following Java snippet is compiled and run?",
    code: "for (int i = 0; i < 3; i++) {\n    System.out.print(i);\n}\nSystem.out.println(i);",
    options: [
      "Prints 0123",
      "Prints 0122",
      "Compilation error: cannot find symbol i",
      "Runtime exception"
    ],
    correctAnswer: "C",
    explanation: "Because i is declared inside the for-loop header, its scope ends at the closing brace of the loop. Referencing i afterward causes a compilation error."
  },
  {
    id: "Q8",
    type: "frq",
    marks: 4,
    title: "Q8 - Sum of Multiples of 3 or 5",
    fileName: "MultiplesSum.java",
    prompt: "Complete the method <code>sumMultiples(int n)</code> using a <code>for</code> loop to return the sum of all integers from <code>1</code> to <code>n</code> (inclusive) that are divisible by <code>3</code> or <code>5</code>.<br><ul><li>Example: <code>sumMultiples(10)</code> returns <code>33</code> (3 + 5 + 6 + 9 + 10).</li></ul>",
    starterCode: "public class MultiplesSum {\n    public static int sumMultiples(int n) {\n        // Write your for loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(sumMultiples(10)); // Expected: 33\n        System.out.println(sumMultiples(15)); // Expected: 60\n    }\n}",
    sampleSolution: "public class MultiplesSum {\n    public static int sumMultiples(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) {\n            if (i % 3 == 0 || i % 5 == 0) {\n                sum += i;\n            }\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(sumMultiples(10));\n        System.out.println(sumMultiples(15));\n    }\n}"
  },
  {
    id: "Q9",
    type: "frq",
    marks: 4,
    title: "Q9 - Factorial Calculator",
    fileName: "FactorialLoop.java",
    prompt: "Write a method <code>factorial(int n)</code> that uses a <code>for</code> loop to compute and return <code>n!</code> (<code>1 &times; 2 &times; ... &times; n</code>) as a <code>long</code> for any integer <code>n &ge; 0</code>. By definition, <code>0! = 1</code>.",
    starterCode: "public class FactorialLoop {\n    public static long factorial(int n) {\n        // Write your for loop solution here\n        return 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(factorial(5)); // Expected: 120\n        System.out.println(factorial(0)); // Expected: 1\n    }\n}",
    sampleSolution: "public class FactorialLoop {\n    public static long factorial(int n) {\n        long result = 1;\n        for (int i = 2; i <= n; i++) {\n            result *= i;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n        System.out.println(factorial(0));\n    }\n}"
  },
  {
    id: "Q10",
    type: "frq",
    marks: 4,
    title: "Q10 - Count Factors & Prime Check",
    fileName: "FactorCounter.java",
    prompt: "Complete <code>countFactors(int n)</code> using a <code>for</code> loop to return how many positive divisors <code>n</code> has (for <code>n &ge; 1</code>). Then complete <code>isPrime(int n)</code> so it returns <code>true</code> if <code>n</code> has exactly <code>2</code> factors, and <code>false</code> otherwise.",
    starterCode: "public class FactorCounter {\n    public static int countFactors(int n) {\n        // Write your for loop solution here\n        return 0;\n    }\n\n    public static boolean isPrime(int n) {\n        // Use countFactors(n)\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countFactors(12)); // Expected: 6\n        System.out.println(isPrime(17));      // Expected: true\n        System.out.println(isPrime(1));       // Expected: false\n    }\n}",
    sampleSolution: "public class FactorCounter {\n    public static int countFactors(int n) {\n        int count = 0;\n        for (int i = 1; i <= n; i++) {\n            if (n % i == 0) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static boolean isPrime(int n) {\n        return countFactors(n) == 2;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countFactors(12));\n        System.out.println(isPrime(17));\n        System.out.println(isPrime(1));\n    }\n}"
  },
  {
    id: "Q11",
    type: "frq",
    marks: 4,
    title: "Q11 - Palindrome String Checker",
    fileName: "PalindromeCheck.java",
    prompt: "Complete <code>isPalindrome(String word)</code> using a <code>for</code> loop to build the reversed string (or compare characters from both ends) and return <code>true</code> if <code>word</code> reads the same forward and backward (case-insensitive), or <code>false</code> otherwise.",
    starterCode: "public class PalindromeCheck {\n    public static boolean isPalindrome(String word) {\n        // Write your for loop solution here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"Racecar\")); // Expected: true\n        System.out.println(isPalindrome(\"Java\"));    // Expected: false\n    }\n}",
    sampleSolution: "public class PalindromeCheck {\n    public static boolean isPalindrome(String word) {\n        String clean = word.toLowerCase();\n        String reversed = \"\";\n        for (int i = clean.length() - 1; i >= 0; i--) {\n            reversed += clean.substring(i, i + 1);\n        }\n        return clean.equals(reversed);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"Racecar\"));\n        System.out.println(isPalindrome(\"Java\"));\n    }\n}"
  },
  {
    id: "Q12",
    type: "frq",
    marks: 4,
    title: "Q12 - Alternating Series Sum",
    fileName: "AlternatingSeries.java",
    prompt: "Write a method <code>alternatingSum(int n)</code> that computes the sum of the first <code>n</code> terms of the series:<br><pre class=\"prompt-snippet\">1 - 2 + 3 - 4 + 5 - 6 + ... &plusmn; n</pre>Use a <code>for</code> loop where odd terms are added and even terms are subtracted.",
starterCode: "public class AlternatingSeries {\n    public static int alternatingSum(int n) {\n        // Write your for loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alternatingSum(5)); // Expected: 3\n        System.out.println(alternatingSum(6)); // Expected: -3\n    }\n}",
sampleSolution: "public class AlternatingSeries {\n    public static int alternatingSum(int n) {\n        int sum = 0;\n        for (int i = 1; i <= n; i++) {\n            if (i % 2 == 1) {\n                sum += i;\n            } else {\n                sum -= i;\n            }\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(alternatingSum(5));\n        System.out.println(alternatingSum(6));\n    }\n}"
},
{
id: "Q13",
type: "frq",
marks: 4,
title: "Q13 - Count Overlapping Substring Occurrences",
fileName: "SubstringCounter.java",
prompt: "Complete countMatches(String text, String target) using a for loop to return how many times target appears inside text (including overlapping matches).
Example: countMatches("banana", "ana") returns 2.",
starterCode: "public class SubstringCounter {\n    public static int countMatches(String text, String target) {\n        // Write your for loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countMatches("banana", "ana")); // Expected: 2\n        System.out.println(countMatches("aaaa", "aa"));    // Expected: 3\n    }\n}",
sampleSolution: "public class SubstringCounter {\n    public static int countMatches(String text, String target) {\n        int count = 0;\n        int len = target.length();\n        for (int i = 0; i <= text.length() - len; i++) {\n            if (text.substring(i, i + len).equals(target)) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countMatches("banana", "ana"));\n        System.out.println(countMatches("aaaa", "aa"));\n    }\n}"
},
{
id: "Q14",
type: "frq",
marks: 4,
title: "Q14 - Right-Aligned Number Triangle Pattern",
fileName: "NumberTriangle.java",
prompt: "Complete printTriangle(int rows) using nested for loops to print a number triangle where row r prints the digits 1 through r.
For rows = 4, output:
<pre class="prompt-snippet">1\n12\n123\n1234",
starterCode: "public class NumberTriangle {\n    public static void printTriangle(int rows) {\n        // Write your nested for loops here\n    }\n\n    public static void main(String[] args) {\n        printTriangle(4);\n    }\n}",
sampleSolution: "public class NumberTriangle {\n    public static void printTriangle(int rows) {\n        for (int r = 1; r <= rows; r++) {\n            for (int c = 1; c <= r; c++) {\n                System.out.print(c);\n            }\n            System.out.println();\n        }\n    }\n\n    public static void main(String[] args) {\n        printTriangle(4);\n    }\n}"
},
{
id: "Q15",
type: "frq",
marks: 4,
title: "Q15 - Maximum of N User Inputs",
fileName: "MaxOfInputs.java",
prompt: "Complete main so it first reads an integer n (n ≥ 1) from standard input using Scanner, then uses a for loop to read n integers and prints the largest value entered.
Test in the runner by entering 5 14 -3 29 8 19 in the Program Input box (Expected output: 29).",
starterCode: "import java.util.Scanner;\n\npublic class MaxOfInputs {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Read n, then use a for loop to read n integers and print the max\n    }\n}",
sampleSolution: "import java.util.Scanner;\n\npublic class MaxOfInputs {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int max = sc.nextInt();\n        for (int i = 1; i < n; i++) {\n            int val = sc.nextInt();\n            if (val > max) {\n                max = val;\n            }\n        }\n        System.out.println(max);\n    }\n}"
}
];
