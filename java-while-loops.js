window.QUESTIONS = [
  {
    type: "mcq",
    prompt: "What is printed as a result of executing the following Java code segment?",
    code: "int n = 1234;\nint result = 0;\nwhile (n > 0) {\n  result = result * 10 + (n % 10);\n  n /= 10;\n}\nSystem.out.println(result);",
    options: ["1234", "4321", "10", "4000"],
    answer: 1,
    explanation: "In each iteration, n % 10 extracts the last digit and appends it to result while n /= 10 removes the last digit, reversing 1234 into 4321."
  },
  {
    type: "mcq",
    prompt: "How many times will the body of the following while loop execute?",
    code: "int count = 5;\nwhile (count < 20) {\n  count += 4;\n}",
    options: ["3", "4", "5", "Infinite loop"],
    answer: 1,
    explanation: "count starts at 5 and takes values 9, 13, 17, and 21 across 4 iterations before count < 20 becomes false."
  },
  {
    type: "frq",
    prompt: "Write a static Java method <code>sumDigits(int num)</code> that uses a <code>while</code> loop to return the sum of all digits in a non-negative integer <code>num</code>. For example, <code>sumDigits(419)</code> should return <code>14</code>.",
    starterCode: "public static int sumDigits(int num) {\n  // Write your while loop implementation here\n  \n}",
    sampleSolution: "public static int sumDigits(int num) {\n  int sum = 0;\n  while (num > 0) {\n    sum += num % 10;\n    num /= 10;\n  }\n  return sum;\n}"
  },
  {
    type: "frq",
    prompt: "Write a static Java method <code>countDivisions(int n)</code> that returns how many times a positive integer <code>n</code> can be divided by <code>2</code> using integer division before it becomes <code>0</code>.",
    starterCode: "public static int countDivisions(int n) {\n  // Write your code here\n  \n}",
    sampleSolution: "public static int countDivisions(int n) {\n  int count = 0;\n  while (n > 0) {\n    n /= 2;\n    count++;\n  }\n  return count;\n}"
  }
];
