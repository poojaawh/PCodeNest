window.EXAM_CONFIG = {
  title: "Java While Loops Practice",
  badgeText: "Java Practice",
  language: "java"
};

window.QUESTIONS = [
  {
    id: "Q1",
    type: "mcq",
    marks: 1,
    title: "Q1 - Loop Iteration Count",
    prompt: "How many times will <code>Hello</code> be printed when the following Java code runs?",
    code: "int count = 1;\nwhile (count <= 5) {\n    System.out.println(\"Hello\");\n    count += 2;\n}",
    options: [
      "2 times",
      "3 times",
      "4 times",
      "5 times"
    ],
    correctAnswer: "B",
    explanation: "count takes values 1, 3, and 5 (3 iterations). When count becomes 7, count <= 5 is false and the loop ends."
  },
  {
    id: "Q2",
    type: "mcq",
    marks: 1,
    title: "Q2 - Digit Extraction with % and /",
    prompt: "What is printed by the following code segment?",
    code: "int num = 4729;\nint result = 0;\nwhile (num > 0) {\n    int digit = num % 10;\n    if (digit % 2 == 0) {\n        result += digit;\n    }\n    num /= 10;\n}\nSystem.out.println(result);",
    options: [
      "6",
      "11",
      "16",
      "22"
    ],
    correctAnswer: "A",
    explanation: "The digits extracted from right to left are 9, 2, 7, and 4. Only the even digits (2 and 4) are added, giving 2 + 4 = 6."
  },
  {
    id: "Q3",
    type: "mcq",
    marks: 1,
    title: "Q3 - Conditional Accumulator",
    prompt: "What is the value of <code>sum</code> after the <code>while</code> loop finishes?",
    code: "int x = 10;\nint sum = 0;\nwhile (x > 0) {\n    if (x % 3 != 0) {\n        sum += x;\n    }\n    x -= 3;\n}\nSystem.out.println(sum);",
    options: [
      "10",
      "18",
      "22",
      "25"
    ],
    correctAnswer: "C",
    explanation: "x takes values 10, 7, 4, and 1. None of these are divisible by 3, so sum = 10 + 7 + 4 + 1 = 22."
  },
  {
    id: "Q4",
    type: "mcq",
    marks: 1,
    title: "Q4 - Infinite Loop Detection",
    prompt: "Which of the following <code>while</code> loops will result in an infinite loop?",
    options: [
      "<code>int a = 5; while (a > 0) { a--; }</code>",
      "<code>int b = 1; while (b < 10) { b *= 2; }</code>",
      "<code>int c = 10; while (c != 0) { c -= 3; }</code>",
      "<code>int d = 8; while (d >= 2) { d /= 2; }</code>"
    ],
    correctAnswer: "C",
    explanation: "c starts at 10 and decreases by 3 each step: 10, 7, 4, 1, -2, -5... It skips 0 completely, so c != 0 stays true forever."
  },
  {
    id: "Q5",
    type: "mcq",
    marks: 1,
    title: "Q5 - String Character Traversal",
    prompt: "What does the following code print?",
    code: "String word = \"BANANA\";\nint i = 0;\nint count = 0;\nwhile (i < word.length()) {\n    if (word.substring(i, i + 1).equals(\"A\")) {\n        count++;\n    }\n    i++;\n}\nSystem.out.println(count);",
    options: [
      "1",
      "2",
      "3",
      "6"
    ],
    correctAnswer: "C",
    explanation: "The loop checks every single character in \"BANANA\" and counts how many times \"A\" appears (indices 1, 3, and 5), printing 3."
  },
  {
    id: "Q6",
    type: "mcq",
    marks: 1,
    title: "Q6 - Pre-Increment Inside Loop Header",
    prompt: "What is the exact output of the following code?",
    code: "int k = 0;\nwhile (++k < 4) {\n    System.out.print(k + \" \");\n}",
    options: [
      "0 1 2 3",
      "1 2 3",
      "1 2 3 4",
      "0 1 2 3 4"
    ],
    correctAnswer: "B",
    explanation: "++k increments k before testing k < 4. The condition is true for k = 1, 2, and 3. When k becomes 4, 4 < 4 is false."
  },
  {
    id: "Q7",
    type: "mcq",
    marks: 1,
    title: "Q7 - Equivalent Loop Condition (De Morgan's Law)",
    prompt: "Suppose <code>x</code> and <code>y</code> are <code>int</code> variables. Which loop header is logically equivalent to:<br><pre class=\"prompt-snippet\">while (!(x <= 0 || y >= 100))</pre>",
    options: [
      "<code>while (x > 0 && y < 100)</code>",
      "<code>while (x > 0 || y < 100)</code>",
      "<code>while (x >= 0 && y <= 100)</code>",
      "<code>while (x < 0 && y > 100)</code>"
    ],
    correctAnswer: "A",
    explanation: "By De Morgan's Law, !(A || B) becomes !A && !B. Negating x <= 0 gives x > 0, and negating y >= 100 gives y < 100."
  },
  {
    id: "Q8",
    type: "frq",
    marks: 4,
    title: "Q8 - Product of Non-Zero Digits",
    fileName: "DigitProduct.java",
    prompt: "Complete the method <code>nonZeroDigitProduct(int n)</code> that returns the product of all non-zero digits in a positive integer <code>n</code>. If a digit is <code>0</code>, ignore it.<br><ul><li>Example: <code>nonZeroDigitProduct(2045)</code> returns <code>40</code> (2 &times; 4 &times; 5).</li><li>Example: <code>nonZeroDigitProduct(700)</code> returns <code>7</code>.</li></ul>",
    starterCode: "public class DigitProduct {\n    public static int nonZeroDigitProduct(int n) {\n        // Write your while loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(nonZeroDigitProduct(2045)); // Expected: 40\n        System.out.println(nonZeroDigitProduct(700));  // Expected: 7\n    }\n}",
    sampleSolution: "public class DigitProduct {\n    public static int nonZeroDigitProduct(int n) {\n        int product = 1;\n        while (n > 0) {\n            int digit = n % 10;\n            if (digit != 0) {\n                product *= digit;\n            }\n            n /= 10;\n        }\n        return product;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(nonZeroDigitProduct(2045));\n        System.out.println(nonZeroDigitProduct(700));\n    }\n}"
  },
  {
    id: "Q9",
    type: "frq",
    marks: 4,
    title: "Q9 - Collatz Sequence Step Counter",
    fileName: "CollatzSteps.java",
    prompt: "Write a method <code>countSteps(int n)</code> that takes a positive integer <code>n</code> and repeatedly applies the Collatz rule until <code>n</code> reaches <code>1</code>:<ul><li>If <code>n</code> is even, divide <code>n</code> by 2.</li><li>If <code>n</code> is odd, replace <code>n</code> with <code>3 * n + 1</code>.</li></ul>Return the total number of steps taken to reach <code>1</code> (if <code>n == 1</code> initially, return <code>0</code>).",
    starterCode: "public class CollatzSteps {\n    public static int countSteps(int n) {\n        // Write your while loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSteps(6)); // Expected: 8\n        System.out.println(countSteps(1)); // Expected: 0\n    }\n}",
    sampleSolution: "public class CollatzSteps {\n    public static int countSteps(int n) {\n        int steps = 0;\n        while (n > 1) {\n            if (n % 2 == 0) {\n                n /= 2;\n            } else {\n                n = 3 * n + 1;\n            }\n            steps++;\n        }\n        return steps;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countSteps(6));\n        System.out.println(countSteps(1));\n    }\n}"
  },
  {
    id: "Q10",
    type: "frq",
    marks: 4,
    title: "Q10 - Reverse an Integer",
    fileName: "ReverseNumber.java",
    prompt: "Complete the method <code>reverseInt(int n)</code> that reverses the digits of a non-negative integer <code>n</code> using arithmetic operations (<code>%</code> and <code>/</code>) inside a <code>while</code> loop—do <strong>not</strong> convert the number to a <code>String</code>.<br><ul><li>Example: <code>reverseInt(12340)</code> returns <code>4321</code>.</li></ul>",
    starterCode: "public class ReverseNumber {\n    public static int reverseInt(int n) {\n        // Write your while loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverseInt(12340)); // Expected: 4321\n        System.out.println(reverseInt(905));   // Expected: 509\n    }\n}",
    sampleSolution: "public class ReverseNumber {\n    public static int reverseInt(int n) {\n        int reversed = 0;\n        while (n > 0) {\n            int digit = n % 10;\n            reversed = reversed * 10 + digit;\n            n /= 10;\n        }\n        return reversed;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverseInt(12340));\n        System.out.println(reverseInt(905));\n    }\n}"
  },
  {
    id: "Q11",
    type: "frq",
    marks: 4,
    title: "Q11 - Greatest Common Divisor (Euclidean Algorithm)",
    fileName: "GcdFinder.java",
    prompt: "Implement <code>findGCD(int a, int b)</code> for two positive integers <code>a</code> and <code>b</code> using Euclid's algorithm with a <code>while</code> loop:<br>While <code>b != 0</code>, compute <code>int rem = a % b</code>, set <code>a = b</code>, and set <code>b = rem</code>. Return <code>a</code> when the loop finishes.",
    starterCode: "public class GcdFinder {\n    public static int findGCD(int a, int b) {\n        // Write your while loop solution here\n        return 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findGCD(48, 18)); // Expected: 6\n        System.out.println(findGCD(35, 64)); // Expected: 1\n    }\n}",
    sampleSolution: "public class GcdFinder {\n    public static int findGCD(int a, int b) {\n        while (b != 0) {\n            int rem = a % b;\n            a = b;\n            b = rem;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(findGCD(48, 18));\n        System.out.println(findGCD(35, 64));\n    }\n}"
  },
  {
    id: "Q12",
    type: "frq",
    marks: 4,
    title: "Q12 - Count Vowels in a String",
    fileName: "VowelCounter.java",
    prompt: "Complete the method <code>countVowels(String text)</code> using a <code>while</code> loop to count how many lowercase or uppercase vowels (<code>a, e, i, o, u</code>) appear in <code>text</code>.",
starterCode: "public class VowelCounter {\n    public static int countVowels(String text) {\n        // Write your while loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countVowels("Computer Science")); // Expected: 6\n        System.out.println(countVowels("Rhythm"));           // Expected: 0\n    }\n}",
sampleSolution: "public class VowelCounter {\n    public static int countVowels(String text) {\n        String lower = text.toLowerCase();\n        int count = 0;\n        int i = 0;\n        while (i < lower.length()) {\n            String ch = lower.substring(i, i + 1);\n            if ("aeiou".indexOf(ch) != -1) {\n                count++;\n            }\n            i++;\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countVowels("Computer Science"));\n        System.out.println(countVowels("Rhythm"));\n    }\n}"
},
{
id: "Q13",
type: "frq",
marks: 4,
title: "Q13 - Compound Savings Goal Tracker",
fileName: "SavingsGoal.java",
prompt: "Write a method monthsToGoal(double initialDeposit, double monthlyRate, double target) that returns how many full months it takes for an account balance starting at initialDeposit to reach or exceed target. Each month, the balance increases by balance * monthlyRate.",
starterCode: "public class SavingsGoal {\n    public static int monthsToGoal(double initialDeposit, double monthlyRate, double target) {\n        // Write your while loop solution here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(monthsToGoal(1000.0, 0.05, 1200.0)); // Expected: 4\n        System.out.println(monthsToGoal(500.0, 0.10, 500.0));   // Expected: 0\n    }\n}",
sampleSolution: "public class SavingsGoal {\n    public static int monthsToGoal(double initialDeposit, double monthlyRate, double target) {\n        double balance = initialDeposit;\n        int months = 0;\n        while (balance < target) {\n            balance += balance * monthlyRate;\n            months++;\n        }\n        return months;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(monthsToGoal(1000.0, 0.05, 1200.0));\n        System.out.println(monthsToGoal(500.0, 0.10, 500.0));\n    }\n}"
},
{
id: "Q14",
type: "frq",
marks: 4,
title: "Q14 - Largest Power of 2 Less Than or Equal to N",
fileName: "LargestPowerOfTwo.java",
prompt: "Complete the method maxPowerOfTwo(int n) that takes an integer n ≥ 1 and uses a while loop to return the largest power of 2 (1, 2, 4, 8, 16, ...) that is less than or equal to n.",
starterCode: "public class LargestPowerOfTwo {\n    public static int maxPowerOfTwo(int n) {\n        // Write your while loop solution here\n        return 1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxPowerOfTwo(25)); // Expected: 16\n        System.out.println(maxPowerOfTwo(32)); // Expected: 32\n    }\n}",
sampleSolution: "public class LargestPowerOfTwo {\n    public static int maxPowerOfTwo(int n) {\n        int power = 1;\n        while (power * 2 <= n) {\n            power *= 2;\n        }\n        return power;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(maxPowerOfTwo(25));\n        System.out.println(maxPowerOfTwo(32));\n    }\n}"
},
{
id: "Q15",
type: "frq",
marks: 4,
title: "Q15 - Sentinel-Controlled Input Average",
fileName: "SentinelAverage.java",
prompt: "Complete main so it reads integers from standard input using Scanner until the sentinel value -1 is entered. Print the average of all valid numbers entered before -1 as a double. If -1 is the very first number entered, print 0.0.
Test in the runner by entering numbers like 10 20 30 -1 in the Program Input box.",
starterCode: "import java.util.Scanner;\n\npublic class SentinelAverage {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Read integers until -1 and print the average\n    }\n}",
sampleSolution: "import java.util.Scanner;\n\npublic class SentinelAverage {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int sum = 0;\n        int count = 0;\n        while (sc.hasNextInt()) {\n            int val = sc.nextInt();\n            if (val == -1) {\n                break;\n            }\n            sum += val;\n            count++;\n        }\n        if (count == 0) {\n            System.out.println(0.0);\n        } else {\n            System.out.println((double) sum / count);\n        }\n    }\n}"
}
];
