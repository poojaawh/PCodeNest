window.EXAM_CONFIG = {
  "title": "Java If-Else & Multi-If Challenge (No Nested If)",
  "badgeText": "JAVA IF-ELSE",
  "durationMinutes": 90,
  "storageKeyPrefix": "java_if_else_challenge"
};

window.QUESTIONS = [
  {
    "id": "ie_out_1",
    "type": "code",
    "marks": 1,
    "fileName": "Output1.txt",
    "title": "Q1 (Output) - if-else-if vs. Separate if",
    "body": "<p>Find the exact output printed to the console.</p>",
    "code": "int x = 12;\nif (x % 2 == 0)\n    x += 3;\nelse if (x % 3 == 0)\n    x += 10;\nif (x % 5 == 0)\n    x *= 2;\nelse\n    x -= 1;\nSystem.out.println(x);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 30\nFirst branch runs (12 % 2 == 0), so x becomes 15 and else if is skipped. Next separate if checks 15 % 5 == 0 (true), so x becomes 30."
  },
  {
    "id": "ie_out_2",
    "type": "code",
    "marks": 1,
    "fileName": "Output2.txt",
    "title": "Q2 (Output) - Overlapping Ladder Order",
    "body": "<p>Predict the exact output carefully.</p>",
    "code": "int marks = 85;\nString grade = \"F\";\nif (marks >= 60)\n    grade = \"C\";\nelse if (marks >= 80)\n    grade = \"A\";\nelse if (marks >= 70)\n    grade = \"B\";\nSystem.out.println(grade);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: C\nBecause marks >= 60 appears first in the else-if ladder and is true for 85, Java assigns \"C\" and skips the remaining branches."
  },
  {
    "id": "ie_out_3",
    "type": "code",
    "marks": 1,
    "fileName": "Output3.txt",
    "title": "Q3 (Output) - Sequential if Overwrites",
    "body": "<p>Compare multiple standalone <code class='inline-code'>if</code> statements with an <code class='inline-code'>else if</code> ladder.</p>",
    "code": "int marks = 85;\nString grade = \"F\";\nif (marks >= 60)\n    grade = \"C\";\nif (marks >= 70)\n    grade = \"B\";\nif (marks >= 80)\n    grade = \"A\";\nelse\n    grade = \"D\";\nSystem.out.println(grade);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: A\nEach standalone if runs in order: \"C\" -> \"B\" -> \"A\". The final else pairs only with marks >= 80 (true), so else is skipped."
  },
  {
    "id": "ie_out_4",
    "type": "code",
    "marks": 1,
    "fileName": "Output4.txt",
    "title": "Q4 (Output) - Short-Circuit || Into else",
    "body": "<p>Trace both the condition and side effects carefully.</p>",
    "code": "int a = 4, b = 7;\nif (a > 5 || ++b < 8)\n    a = a + b;\nelse\n    b = b - a;\nSystem.out.println(a + \":\" + b);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 4:4\na > 5 is false, so ++b runs and b becomes 8. 8 < 8 is false, so else executes: b = 8 - 4 = 4."
  },
  {
    "id": "ie_out_5",
    "type": "code",
    "marks": 1,
    "fileName": "Output5.txt",
    "title": "Q5 (Output) - Post-Increment Inside else if",
    "body": "<p>Find the exact printed output.</p>",
    "code": "int n = 6;\nif (n++ > 6)\n    n += 10;\nelse if (++n == 8)\n    n *= 2;\nelse\n    n -= 3;\nSystem.out.println(n);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 16\nn++ compares 6 > 6 (false), then n becomes 7. In else if, ++n makes n equal to 8 (8 == 8 is true), so n *= 2 gives 16."
  },
  {
    "id": "ie_out_6",
    "type": "code",
    "marks": 1,
    "fileName": "Output6.txt",
    "title": "Q6 (Output) - Character Range Toggle",
    "body": "<p>Determine the exact console output.</p>",
    "code": "char ch = 'e';\nif (ch >= 'A' && ch <= 'Z')\n    ch = (char)(ch + 32);\nelse if (ch >= 'a' && ch <= 'z')\n    ch = (char)(ch - 32);\nif (ch == 'E')\n    System.out.println(ch + \"-\" + (int)ch);\nelse\n    System.out.println(\"OTHER\");",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: E-69\n'e' (101) falls in 'a'..'z', so 101 - 32 = 69 ('E'). The second if matches 'E' and prints E-69."
  },
  {
    "id": "ie_out_7",
    "type": "code",
    "marks": 1,
    "fileName": "Output7.txt",
    "title": "Q7 (Output) - Integer Division vs. Double in if-else",
    "body": "<p>Watch integer division rules in Java.</p>",
    "code": "int p = 7, q = 2;\ndouble res = 0;\nif (p / q == 3.5)\n    res = p + q;\nelse\n    res = p / q;\nSystem.out.println(res);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 3.0\nInteger division p / q evaluates to 3 (not 3.5), so else executes and assigns 3 to double res, printing 3.0."
  },
  {
    "id": "ie_out_8",
    "type": "code",
    "marks": 1,
    "fileName": "Output8.txt",
    "title": "Q8 (Output) - Logical Operator Precedence",
    "body": "<p>Remember <code class='inline-code'>&&</code> binds tighter than <code class='inline-code'>||</code>.</p>",
    "code": "int x = 2, y = 5, z = 9;\nif (x > 3 && y == 5 || z == 9)\n    x += 4;\nelse\n    y += 4;\nif (x == 6 && y == 9)\n    z = 0;\nelse\n    z = x + y;\nSystem.out.println(x + \" \" + y + \" \" + z);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 6 5 11\nFirst condition evaluates as (false && true) || true -> true, so x becomes 6 and y stays 5. Second condition is false, so z = 6 + 5 = 11."
  },
  {
    "id": "ie_out_9",
    "type": "code",
    "marks": 1,
    "fileName": "Output9.txt",
    "title": "Q9 (Output) - Boolean Flag Reassignment",
    "body": "<p>Trace each statement line by line.</p>",
    "code": "boolean ok = false;\nint total = 20;\nif (ok = false)\n    total += 50;\nelse\n    total -= 5;\nif (!ok)\n    total *= 2;\nelse\n    total /= 3;\nSystem.out.println(total);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 30\nok = false evaluates to false, so else runs and total becomes 15. Next, !ok is true, so total becomes 15 * 2 = 30."
  },
  {
    "id": "ie_out_10",
    "type": "code",
    "marks": 1,
    "fileName": "Output10.txt",
    "title": "Q10 (Output) - Remainder Parity Chain",
    "body": "<p>Predict the exact value printed.</p>",
    "code": "int k = -7;\nif (k % 2 == 1)\n    k = k + 10;\nelse if (k % 2 == -1)\n    k = k * -2;\nelse\n    k = 0;\nif (k > 10)\n    k = k - 4;\nelse\n    k = k + 4;\nSystem.out.println(k);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 10\nIn Java, -7 % 2 equals -1, so else if runs and k becomes 14. Since 14 > 10, k becomes 14 - 4 = 10."
  },
  {
    "id": "ie_prog_1",
    "type": "code",
    "marks": 4,
    "fileName": "QuadraticRootsFlat.java",
    "title": "Q11 (Program) - Quadratic Equation Root Nature",
    "body": "<p>Read doubles <code class='inline-code'>a, b, c</code> (<code class='inline-code'>a != 0</code>) and compute <code class='inline-code'>d = b * b - 4 * a * c</code>. Print <code class='inline-code'>REAL AND DISTINCT</code>, <code class='inline-code'>REAL AND EQUAL</code>, or <code class='inline-code'>IMAGINARY</code> along with the roots when real.</p><p><strong>Rule:</strong> Use <code class='inline-code'>if / else if / else</code> and/or multiple <code class='inline-code'>if</code> statements with <strong>no nested if</strong>.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass QuadraticRootsFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double a = sc.nextDouble();\n        double b = sc.nextDouble();\n        double c = sc.nextDouble();\n        // Write solution without nested if\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass QuadraticRootsFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double a = sc.nextDouble();\n        double b = sc.nextDouble();\n        double c = sc.nextDouble();\n        double d = b * b - 4 * a * c;\n\n        if (d > 0) {\n            double r1 = (-b + Math.sqrt(d)) / (2 * a);\n            double r2 = (-b - Math.sqrt(d)) / (2 * a);\n            System.out.println(\"REAL AND DISTINCT: \" + r1 + \", \" + r2);\n        } else if (d == 0) {\n            double r = -b / (2 * a);\n            System.out.println(\"REAL AND EQUAL: \" + r);\n        } else {\n            System.out.println(\"IMAGINARY\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_2",
    "type": "code",
    "marks": 4,
    "fileName": "LibraryFineFlat.java",
    "title": "Q12 (Program) - Library Late Fine & Membership Status",
    "body": "<p>Read integer <code class='inline-code'>daysLate</code> (&gt;= 0). Charge Rs. 2/day for days 1-5, Rs. 4/day for days 6-10, and Rs. 7/day above 10 days. Print the fine, and separately print <code class='inline-code'>MEMBERSHIP CANCELLED</code> if <code class='inline-code'>daysLate &gt; 30</code> else <code class='inline-code'>MEMBERSHIP ACTIVE</code>.</p><p><strong>Rule:</strong> No nested <code class='inline-code'>if</code> statements.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass LibraryFineFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int daysLate = sc.nextInt();\n        // Write solution without nested if\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass LibraryFineFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int daysLate = sc.nextInt();\n        int fine = 0;\n\n        if (daysLate <= 5) {\n            fine = daysLate * 2;\n        } else if (daysLate <= 10) {\n            fine = 10 + (daysLate - 5) * 4;\n        } else {\n            fine = 10 + 20 + (daysLate - 10) * 7;\n        }\n\n        System.out.println(\"Fine: Rs. \" + fine);\n        if (daysLate > 30) {\n            System.out.println(\"MEMBERSHIP CANCELLED\");\n        } else {\n            System.out.println(\"MEMBERSHIP ACTIVE\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_3",
    "type": "code",
    "marks": 4,
    "fileName": "QuadrantFinderFlat.java",
    "title": "Q13 (Program) - Cartesian Point Position Classifier",
    "body": "<p>Read integers <code class='inline-code'>x</code> and <code class='inline-code'>y</code> and print one label: <code class='inline-code'>ORIGIN</code>, <code class='inline-code'>X-AXIS</code>, <code class='inline-code'>Y-AXIS</code>, <code class='inline-code'>Q1</code>, <code class='inline-code'>Q2</code>, <code class='inline-code'>Q3</code>, or <code class='inline-code'>Q4</code>.</p><p><strong>Rule:</strong> Use flat <code class='inline-code'>if / else if / else</code> only (no nested if).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass QuadrantFinderFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n        // Write solution without nested if\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass QuadrantFinderFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n\n        if (x == 0 && y == 0) {\n            System.out.println(\"ORIGIN\");\n        } else if (y == 0) {\n            System.out.println(\"X-AXIS\");\n        } else if (x == 0) {\n            System.out.println(\"Y-AXIS\");\n        } else if (x > 0 && y > 0) {\n            System.out.println(\"Q1\");\n        } else if (x < 0 && y > 0) {\n            System.out.println(\"Q2\");\n        } else if (x < 0 && y < 0) {\n            System.out.println(\"Q3\");\n        } else {\n            System.out.println(\"Q4\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_4",
    "type": "code",
    "marks": 4,
    "fileName": "CharTypeFlat.java",
    "title": "Q14 (Program) - Character Category & Case Reporter",
    "body": "<p>Read a single character <code class='inline-code'>ch</code> using <code class='inline-code'>sc.next().charAt(0)</code>. Print whether it is <code class='inline-code'>UPPERCASE</code>, <code class='inline-code'>LOWERCASE</code>, <code class='inline-code'>DIGIT</code>, or <code class='inline-code'>SPECIAL</code>, and in a second check print <code class='inline-code'>VOWEL</code> if it is an English vowel (upper or lower) else <code class='inline-code'>NOT VOWEL</code>.</p><p><strong>Rule:</strong> No nested <code class='inline-code'>if</code> statements.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass CharTypeFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char ch = sc.next().charAt(0);\n        // Write solution without nested if\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass CharTypeFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char ch = sc.next().charAt(0);\n\n        if (ch >= 'A' && ch <= 'Z') {\n            System.out.println(\"UPPERCASE\");\n        } else if (ch >= 'a' && ch <= 'z') {\n            System.out.println(\"LOWERCASE\");\n        } else if (ch >= '0' && ch <= '9') {\n            System.out.println(\"DIGIT\");\n        } else {\n            System.out.println(\"SPECIAL\");\n        }\n\n        String vowels = \"AEIOUaeiou\";\n        if (vowels.indexOf(ch) != -1) {\n            System.out.println(\"VOWEL\");\n        } else {\n            System.out.println(\"NOT VOWEL\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_5",
    "type": "code",
    "marks": 4,
    "fileName": "BonusCalculatorFlat.java",
    "title": "Q15 (Program) - Salary Bonus & Performance Allowance",
    "body": "<p>Read double <code class='inline-code'>salary</code> and integer <code class='inline-code'>years</code>. Base bonus is 15% of salary if <code class='inline-code'>years &gt;= 10</code>, 10% if <code class='inline-code'>years &gt;= 5</code>, else 5%. In a separate <code class='inline-code'>if</code>, add Rs. 2000 if <code class='inline-code'>salary &lt; 30000</code>. Print final total payout.</p><p><strong>Rule:</strong> No nested <code class='inline-code'>if</code> statements.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass BonusCalculatorFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double salary = sc.nextDouble();\n        int years = sc.nextInt();\n        // Write solution without nested if\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass BonusCalculatorFlat {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double salary = sc.nextDouble();\n        int years = sc.nextInt();\n        double bonus;\n\n        if (years >= 10) {\n            bonus = salary * 0.15;\n        } else if (years >= 5) {\n            bonus = salary * 0.10;\n        } else {\n            bonus = salary * 0.05;\n        }\n\n        if (salary < 30000) {\n            bonus += 2000;\n        }\n\n        System.out.println(\"Total Payout: \" + (salary + bonus));\n    }\n}"
  },
  {
    "id": "ie_prog_6",
    "type": "code",
    "marks": 4,
    "fileName": "AgeCertificationRating.java",
    "title": "Q16 (Program) - Content Certification Rating by Age",
    "body": "<p>Write a program to accept the age of a person and display the category, rating, and description as per the table below (using flat <code class='inline-code'>if / else if / else</code> with no nested <code class='inline-code'>if</code>):</p><ul><li><strong>Age &lt; 7 (Kids):</strong> <code class='inline-code'>U</code> &mdash; Suitable for children and persons of all ages</li><li><strong>Age 7 to 12 (Kids):</strong> <code class='inline-code'>U/A 7+</code> &mdash; Suitable for children 7 and above and under parental guidance for persons under age of 7</li><li><strong>Age 13 to 15 (Teens):</strong> <code class='inline-code'>U/A 13+</code> &mdash; Suitable for persons aged 13 and above and under parental guidance for people under age of 13</li><li><strong>Age 16 to 17 (Adults):</strong> <code class='inline-code'>U/A 16+</code> &mdash; Suitable for persons aged 16 and above and under parental guidance for people under age of 16</li><li><strong>Age &gt;= 18 (Adults):</strong> <code class='inline-code'>A</code> &mdash; Content restricted to adults</li></ul>",
    "starterCode": "import java.util.Scanner;\n\nclass AgeCertificationRating {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n        // Print Category, Rating, and Description (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass AgeCertificationRating {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int age = sc.nextInt();\n\n        if (age < 7) {\n            System.out.println(\"Category: Kids\");\n            System.out.println(\"Rating: U\");\n            System.out.println(\"Suitable for children and persons of all ages\");\n        } else if (age < 13) {\n            System.out.println(\"Category: Kids\");\n            System.out.println(\"Rating: U/A 7+\");\n            System.out.println(\"Suitable for children 7 and above and under parental guidance for persons under age of 7\");\n        } else if (age < 16) {\n            System.out.println(\"Category: Teens\");\n            System.out.println(\"Rating: U/A 13+\");\n            System.out.println(\"Suitable for persons aged 13 and above and under parental guidance for people under age of 13\");\n        } else if (age < 18) {\n            System.out.println(\"Category: Adults\");\n            System.out.println(\"Rating: U/A 16+\");\n            System.out.println(\"Suitable for persons aged 16 and above and under parental guidance for people under age of 16\");\n        } else {\n            System.out.println(\"Category: Adults\");\n            System.out.println(\"Rating: A\");\n            System.out.println(\"Content restricted to adults\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_7",
    "type": "code",
    "marks": 4,
    "fileName": "TemperatureStatus.java",
    "title": "Q17 (Program) - Temperature Weather Description",
    "body": "<p>Write a program to show the output as per the information below on accepting the temperature as input from the user (no nested <code class='inline-code'>if</code>):</p><ul><li>Temperature &gt;= 100: <code class='inline-code'>dangerously hot</code></li><li>Temperature &gt;= 90: <code class='inline-code'>very hot</code></li><li>Temperature &gt;= 80: <code class='inline-code'>hot</code></li><li>Temperature &gt;= 70: <code class='inline-code'>warm</code></li><li>Temperature &lt; 70: <code class='inline-code'>cool</code></li></ul>",
    "starterCode": "import java.util.Scanner;\n\nclass TemperatureStatus {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double temp = sc.nextDouble();\n        // Print weather description (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass TemperatureStatus {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double temp = sc.nextDouble();\n\n        if (temp >= 100) {\n            System.out.println(\"dangerously hot\");\n        } else if (temp >= 90) {\n            System.out.println(\"very hot\");\n        } else if (temp >= 80) {\n            System.out.println(\"hot\");\n        } else if (temp >= 70) {\n            System.out.println(\"warm\");\n        } else {\n            System.out.println(\"cool\");\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_8",
    "type": "code",
    "marks": 4,
    "fileName": "ElectricBillSlabs.java",
    "title": "Q18 (Program) - Progressive Electricity Bill Calculator",
    "body": "<p>Accept electric units from the user and calculate the bill according to the following slab rates (no nested <code class='inline-code'>if</code>):</p><ul><li>First 100 units: <strong>free</strong></li><li>Next 200 units (101 to 300): <strong>Rs 2 per unit</strong></li><li>Above 300 units: <strong>Rs 3 per unit</strong></li></ul>",
    "starterCode": "import java.util.Scanner;\n\nclass ElectricBillSlabs {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int units = sc.nextInt();\n        // Calculate and print total electricity bill (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass ElectricBillSlabs {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int units = sc.nextInt();\n        double bill = 0.0;\n\n        if (units <= 100) {\n            bill = 0.0;\n        } else if (units <= 300) {\n            bill = (units - 100) * 2.0;\n        } else {\n            bill = (200 * 2.0) + (units - 300) * 3.0;\n        }\n\n        System.out.println(\"Total Bill: Rs. \" + bill);\n    }\n}"
  },
  {
    "id": "ie_prog_9",
    "type": "code",
    "marks": 4,
    "fileName": "CheapestTransport.java",
    "title": "Q19 (Program) - Cheapest Transport Fare Finder",
    "body": "<p>A student must travel <code class='inline-code'>n</code> kilometers and can choose between three modes of transport:</p><ul><li><strong>Taxi:</strong> Starting fee 0.70 USD; Day rate 0.79 USD/km; Night rate 0.90 USD/km. Available for any distance (intended below 20 km).</li><li><strong>Bus:</strong> Day/Night rate 0.09 USD/km. Can be used for distances of at least 20 km.</li><li><strong>Train:</strong> Day/Night rate 0.06 USD/km. Can be used for distances of at least 100 km.</li></ul><p>Read <code class='inline-code'>n</code> (integer/double) and <code class='inline-code'>period</code> (<code class='inline-code'>day</code> or <code class='inline-code'>night</code>), and compute the cheapest transport price (no nested <code class='inline-code'>if</code>).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass CheapestTransport {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        String period = sc.next();\n        // Compute and print cheapest transport price (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass CheapestTransport {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        String period = sc.next();\n        double price = 0.0;\n\n        if (n >= 100) {\n            price = n * 0.06;\n        } else if (n >= 20) {\n            price = n * 0.09;\n        } else if (period.equalsIgnoreCase(\"day\")) {\n            price = 0.70 + n * 0.79;\n        } else {\n            price = 0.70 + n * 0.90;\n        }\n\n        System.out.printf(\"%.2f%n\", price);\n    }\n}"
  },
  {
    "id": "ie_prog_10",
    "type": "code",
    "marks": 4,
    "fileName": "BonusPointsCalculator.java",
    "title": "Q20 (Program) - Points & Multi-Rule Bonus Calculator",
    "body": "<p>Read an integer number of points from the console and calculate the bonus score and total points (points + bonus) without nested <code class='inline-code'>if</code>:</p><ul><li>If points &lt;= 100: bonus is <strong>5</strong></li><li>If points &gt; 100 and &lt;= 1000: bonus is <strong>20%</strong> of points</li><li>If points &gt; 1000: bonus is <strong>10%</strong> of points</li><li><strong>Additional bonus (separate check):</strong> if even, add <strong>+1</strong>; else if last digit is 5, add <strong>+2</strong></li></ul>",
    "starterCode": "import java.util.Scanner;\n\nclass BonusPointsCalculator {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int points = sc.nextInt();\n        // Calculate bonus and total points (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass BonusPointsCalculator {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int points = sc.nextInt();\n        double bonus = 0.0;\n\n        if (points <= 100) {\n            bonus = 5;\n        } else if (points <= 1000) {\n            bonus = points * 0.20;\n        } else {\n            bonus = points * 0.10;\n        }\n\n        if (points % 2 == 0) {\n            bonus += 1;\n        } else if (points % 10 == 5) {\n            bonus += 2;\n        }\n\n        System.out.println(bonus);\n        System.out.println(points + bonus);\n    }\n}"
  },
  {
    "id": "ie_prog_11",
    "type": "code",
    "marks": 4,
    "fileName": "AthletesTotalTime.java",
    "title": "Q21 (Program) - Sum of Three Athletes' Seconds (m:ss)",
    "body": "<p>Three athletes finish in a given number of seconds (each between 1 and 50). Read the three integer times from the console and print their total time in <code class='inline-code'>minutes:seconds</code> format, padding seconds with a leading zero when less than 10 (e.g., <code class='inline-code'>2:02</code>, <code class='inline-code'>1:07</code>, <code class='inline-code'>2:35</code>).</p><p><strong>Rule:</strong> Use <code class='inline-code'>if / else</code> with no nested <code class='inline-code'>if</code>.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass AthletesTotalTime {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int t1 = sc.nextInt();\n        int t2 = sc.nextInt();\n        int t3 = sc.nextInt();\n        // Print total time in minutes:seconds format\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass AthletesTotalTime {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int t1 = sc.nextInt();\n        int t2 = sc.nextInt();\n        int t3 = sc.nextInt();\n\n        int totalSeconds = t1 + t2 + t3;\n        int minutes = totalSeconds / 60;\n        int seconds = totalSeconds % 60;\n\n        if (seconds < 10) {\n            System.out.println(minutes + \":0\" + seconds);\n        } else {\n            System.out.println(minutes + \":\" + seconds);\n        }\n    }\n}"
  },
  {
    "id": "ie_prog_12",
    "type": "code",
    "marks": 4,
    "fileName": "GeometricFigureArea.java",
    "title": "Q22 (Program) - Geometric Figure Area Calculator",
    "body": "<p>Read the type of geometric figure (<code class='inline-code'>square</code>, <code class='inline-code'>rectangle</code>, <code class='inline-code'>circle</code>, or <code class='inline-code'>triangle</code>) on the first line, followed by its dimensions:</p><ul><li><strong>square:</strong> 1 number (side length)</li><li><strong>rectangle:</strong> 2 numbers (length and width)</li><li><strong>circle:</strong> 1 number (radius; use <code class='inline-code'>Math.PI</code>)</li><li><strong>triangle:</strong> 2 numbers (base side and adjacent height)</li></ul><p>Calculate and print the area formatted to 3 decimal places (no nested <code class='inline-code'>if</code>).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass GeometricFigureArea {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String figure = sc.next();\n        // Read dimensions and print area (no nested if)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass GeometricFigureArea {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String figure = sc.next();\n        double area = 0.0;\n\n        if (figure.equalsIgnoreCase(\"square\")) {\n            double s = sc.nextDouble();\n            area = s * s;\n        } else if (figure.equalsIgnoreCase(\"rectangle\")) {\n            double a = sc.nextDouble();\n            double b = sc.nextDouble();\n            area = a * b;\n        } else if (figure.equalsIgnoreCase(\"circle\")) {\n            double r = sc.nextDouble();\n            area = Math.PI * r * r;\n        } else if (figure.equalsIgnoreCase(\"triangle\")) {\n            double base = sc.nextDouble();\n            double h = sc.nextDouble();\n            area = 0.5 * base * h;\n        }\n\n        System.out.printf(\"%.3f%n\", area);\n    }\n}"
  }
];
