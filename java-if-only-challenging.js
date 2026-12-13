window.EXAM_CONFIG = {
  "title": "Java If-Only Challenge (No else)",
  "badgeText": "JAVA IF",
  "durationMinutes": 60,
  "storageKeyPrefix": "java_if_only_saurav"
};

window.QUESTIONS = [
  {
    "id": "if_out_1",
    "type": "code",
    "marks": 1,
    "fileName": "Output1.txt",
    "title": "Q1 (Output) — Sequential State Mutation",
    "body": "<p>Find the exact output. Notice every statement is a separate <code class=\"inline-code\">if</code>.</p>",
    "code": "int x = 10;\nif (x > 5)\n    x = x - 6;\nif (x < 6)\n    x = x * 3;\nif (x == 12)\n    x = x + 5;\nif (x > 15)\n    x = x % 6;\nSystem.out.println(x);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 5\nTrace: 10 -> (10>5) 4 -> (4<6) 12 -> (12==12) 17 -> (17>15) 17 % 6 = 5."
  },
  {
    "id": "if_out_2",
    "type": "code",
    "marks": 1,
    "fileName": "Output2.txt",
    "title": "Q2 (Output) — Semicolon Trap After if",
    "body": "<p>Predict the exact output carefully.</p>",
    "code": "int a = 4, b = 9;\nif (a > b);\n{\n    a = a + 10;\n}\nif (a == 4)\n    b = 0;\nSystem.out.println(a + \":\" + b);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 14:9\nThe semicolon after if (a > b); ends the if statement immediately, so { a = a + 10; } always runs."
  },
  {
    "id": "if_out_3",
    "type": "code",
    "marks": 1,
    "fileName": "Output3.txt",
    "title": "Q3 (Output) — Short-Circuit && Side Effect",
    "body": "<p>Find the exact output printed by Java.</p>",
    "code": "int p = 3, q = 5;\nif (p > 4 && ++q > 5)\n    p = 20;\nif (p == 3 && q++ == 5)\n    p = p + q;\nSystem.out.println(p + \" \" + q);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 9 6\nFirst if short-circuits (p > 4 is false), so ++q never runs (q stays 5). Second if evaluates p == 3 (true) and q++ == 5 (true, then q becomes 6), so p = 3 + 6 = 9."
  },
  {
    "id": "if_out_4",
    "type": "code",
    "marks": 1,
    "fileName": "Output4.txt",
    "title": "Q4 (Output) — Short-Circuit || Side Effect",
    "body": "<p>Find the exact output.</p>",
    "code": "int m = 2, n = 7;\nif (m < 5 || ++n > 10)\n    m = m + 3;\nif (m == 5 || n++ > 0)\n    n = n + 2;\nSystem.out.println(m + \",\" + n);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 5,9\nBoth || conditions short-circuit on the left operand being true, so neither ++n nor n++ executes. n becomes 7 + 2 = 9."
  },
  {
    "id": "if_out_5",
    "type": "code",
    "marks": 1,
    "fileName": "Output5.txt",
    "title": "Q5 (Output) — Missing Braces Trap",
    "body": "<p>Watch indentation vs. actual Java grouping.</p>",
    "code": "int k = 8;\nif (k % 3 == 0)\n    k = k + 2;\n    k = k * 2;\nif (k > 15)\n    k = k - 5;\nSystem.out.println(k);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 11\nWithout braces, only k = k + 2; belongs to the first if (skipped). k = k * 2; always runs (16). Since 16 > 15, k becomes 11."
  },
  {
    "id": "if_out_6",
    "type": "code",
    "marks": 1,
    "fileName": "Output6.txt",
    "title": "Q6 (Output) — Assignment Inside Boolean if",
    "body": "<p>Determine what prints to the console.</p>",
    "code": "boolean flag = false;\nint score = 10;\nif (flag = true)\n    score += 15;\nif (flag)\n    score += 5;\nif (!flag)\n    score = 0;\nSystem.out.println(score + \" \" + flag);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 30 true\nSingle '=' assigns true to flag and evaluates to true. score goes 10 -> 25 -> 30."
  },
  {
    "id": "if_out_7",
    "type": "code",
    "marks": 1,
    "fileName": "Output7.txt",
    "title": "Q7 (Output) — Character Arithmetic & Casting",
    "body": "<p>Find the exact printed output.</p>",
    "code": "char ch = 'C';\nif (ch >= 'A' && ch <= 'F')\n    ch = (char)(ch + 3);\nif (ch == 'F')\n    ch = (char)(ch + 32);\nif (ch > 'a')\n    System.out.println(ch + \":\" + (int)ch);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: f:102\n'C' (67) + 3 = 'F' (70). 70 + 32 = 102 ('f'). Since 'f' > 'a' (102 > 97), it prints f:102."
  },
  {
    "id": "if_out_8",
    "type": "code",
    "marks": 1,
    "fileName": "Output8.txt",
    "title": "Q8 (Output) — Nested if Chain",
    "body": "<p>Trace each nested condition carefully.</p>",
    "code": "int a = 6, b = 4, c = 2;\nif (a > b)\n    if (b < c)\n        a = 100;\nif (a == 6)\n    if (b > c)\n        c = a + b;\nif (c > a)\n    a = c - b;\nSystem.out.println(a + \"-\" + b + \"-\" + c);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 6-4-10\nb < c is false so a stays 6. Second nested if sets c = 10. Third if sees 10 > 6 and sets a = 10 - 4 = 6."
  },
  {
    "id": "if_out_9",
    "type": "code",
    "marks": 1,
    "fileName": "Output9.txt",
    "title": "Q9 (Output) — Precedence Between && and ||",
    "body": "<p>Remember && has higher precedence than || in Java.</p>",
    "code": "int x = 1, y = 2, z = 3;\nint out = 0;\nif (x == 1 || y == 99 && z == 99)\n    out += 10;\nif ((x == 1 || y == 99) && z == 99)\n    out += 20;\nif (x != 1 && y == 2 || z == 3)\n    out += 40;\nSystem.out.println(out);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 50\nFirst condition parses as (x==1) || (false && false) -> true (+10). Second is true && false -> false. Third parses as (false && true) || (z==3) -> true (+40)."
  },
  {
    "id": "if_out_10",
    "type": "code",
    "marks": 1,
    "fileName": "Output10.txt",
    "title": "Q10 (Output) — Post-Increment Inside Consecutive ifs",
    "body": "<p>Trace every increment and decrement in exact order.</p>",
    "code": "int n = 5;\nif (n++ == 5)\n    n += 2;\nif (++n == 9)\n    n--;\nif (n-- == 8)\n    n += 10;\nSystem.out.println(n);",
    "starterCode": "// Write the exact output:\n",
    "sampleSolution": "Output: 17\nn++ compares 5 == 5 (true), n becomes 6, then += 2 makes n = 8. ++n makes n = 9 (9 == 9 is true), n-- makes n = 8. n-- compares 8 == 8 (true), n becomes 7, then += 10 makes n = 17."
  },
  {
    "id": "if_prog_1",
    "type": "code",
    "marks": 4,
    "fileName": "SecondLargestIfOnly.java",
    "title": "Q11 (Program) — Strict Second Largest of 4 Integers",
    "body": "<p>Read 4 distinct integers <code class=\"inline-code\">a, b, c, d</code> and print the <strong>second largest</strong> value.</p><p><strong>Strict Rule:</strong> Use only <code class=\"inline-code\">if</code> statements. Do <strong>not</strong> use <code class=\"inline-code\">else</code>, <code class=\"inline-code\">else if</code>, ternary <code class=\"inline-code\">?:</code>, arrays, or <code class=\"inline-code\">Math.max</code>.</p>",
    "starterCode": "import java.util.Scanner;\n\nclass SecondLargestIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        int d = sc.nextInt();\n        // Use only if statements (no else)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass SecondLargestIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        int d = sc.nextInt();\n\n        int max1 = a;\n        if (b > max1) max1 = b;\n        if (c > max1) max1 = c;\n        if (d > max1) max1 = d;\n\n        int max2 = Integer.MIN_VALUE;\n        if (a < max1 && a > max2) max2 = a;\n        if (b < max1 && b > max2) max2 = b;\n        if (c < max1 && c > max2) max2 = c;\n        if (d < max1 && d > max2) max2 = d;\n\n        System.out.println(\"Second largest: \" + max2);\n    }\n}"
  },
  {
    "id": "if_prog_2",
    "type": "code",
    "marks": 4,
    "fileName": "SortThreeIfOnly.java",
    "title": "Q12 (Program) — Sort 3 Integers In-Place",
    "body": "<p>Read 3 integers <code class=\"inline-code\">a, b, c</code> and rearrange those variables so that <code class=\"inline-code\">a &lt;= b &lt;= c</code>, then print them on one line.</p><p><strong>Strict Rule:</strong> Use only <code class=\"inline-code\">if</code> statements (no <code class=\"inline-code\">else</code>, no arrays, no loops).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass SortThreeIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        // Swap using only if statements\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass SortThreeIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n        int temp;\n\n        if (a > b) { temp = a; a = b; b = temp; }\n        if (b > c) { temp = b; b = c; c = temp; }\n        if (a > b) { temp = a; a = b; b = temp; }\n\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}"
  },
  {
    "id": "if_prog_3",
    "type": "code",
    "marks": 4,
    "fileName": "TriangleClassifierIfOnly.java",
    "title": "Q13 (Program) — Triangle Validity & Type Classifier",
    "body": "<p>Read three positive integer side lengths <code class=\"inline-code\">x, y, z</code>. Print exactly one label: <code class=\"inline-code\">INVALID</code>, <code class=\"inline-code\">EQUILATERAL</code>, <code class=\"inline-code\">ISOSCELES</code>, or <code class=\"inline-code\">SCALENE</code>.</p><p><strong>Strict Rule:</strong> Use only standalone <code class=\"inline-code\">if</code> statements (no <code class=\"inline-code\">else</code> or <code class=\"inline-code\">else if</code>).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass TriangleClassifierIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n        int z = sc.nextInt();\n        // Use only if statements (no else)\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass TriangleClassifierIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int x = sc.nextInt();\n        int y = sc.nextInt();\n        int z = sc.nextInt();\n\n        String result = \"INVALID\";\n        boolean valid = (x > 0 && y > 0 && z > 0 && x + y > z && y + z > x && x + z > y);\n\n        if (valid && x == y && y == z)\n            result = \"EQUILATERAL\";\n        if (valid && ((x == y && y != z) || (y == z && z != x) || (x == z && x != y)))\n            result = \"ISOSCELES\";\n        if (valid && x != y && y != z && x != z)\n            result = \"SCALENE\";\n\n        System.out.println(result);\n    }\n}"
  },
  {
    "id": "if_prog_4",
    "type": "code",
    "marks": 4,
    "fileName": "ElectricitySlabIfOnly.java",
    "title": "Q14 (Program) — Progressive Electricity Bill Calculator",
    "body": "<p>Read integer units consumed (<code class=\"inline-code\">units &gt;= 0</code>) and calculate the bill: first 100 units at Rs. 2/unit, next 150 units (101–250) at Rs. 5/unit, and units above 250 at Rs. 8/unit. Add a 10% surcharge if the base bill exceeds Rs. 1500.</p><p><strong>Strict Rule:</strong> Use only <code class=\"inline-code\">if</code> statements (zero <code class=\"inline-code\">else</code> blocks).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass ElectricitySlabIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int units = sc.nextInt();\n        // Compute bill using only if statements\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass ElectricitySlabIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int units = sc.nextInt();\n        double bill = 0.0;\n\n        if (units <= 100)\n            bill = units * 2.0;\n        if (units > 100 && units <= 250)\n            bill = 200.0 + (units - 100) * 5.0;\n        if (units > 250)\n            bill = 200.0 + 750.0 + (units - 250) * 8.0;\n        if (bill > 1500.0)\n            bill = bill * 1.10;\n\n        System.out.println(\"Bill: Rs. \" + bill);\n    }\n}"
  },
  {
    "id": "if_prog_5",
    "type": "code",
    "marks": 4,
    "fileName": "ValidDateIfOnly.java",
    "title": "Q15 (Program) — Calendar Date Validator (With Leap Year)",
    "body": "<p>Read three integers <code class=\"inline-code\">day</code>, <code class=\"inline-code\">month</code>, and <code class=\"inline-code\">year</code> (<code class=\"inline-code\">year &gt;= 1</code>). Print <code class=\"inline-code\">VALID</code> if it is a real Gregorian calendar date (including leap years: divisible by 4 and not 100, or divisible by 400), and <code class=\"inline-code\">INVALID</code> otherwise.</p><p><strong>Strict Rule:</strong> Use only <code class=\"inline-code\">if</code> statements (no <code class=\"inline-code\">else</code>, no <code class=\"inline-code\">switch</code>, no arrays).</p>",
    "starterCode": "import java.util.Scanner;\n\nclass ValidDateIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int day = sc.nextInt();\n        int month = sc.nextInt();\n        int year = sc.nextInt();\n        // Validate date using only if statements\n    }\n}",
    "sampleSolution": "import java.util.Scanner;\n\nclass ValidDateIfOnly {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int day = sc.nextInt();\n        int month = sc.nextInt();\n        int year = sc.nextInt();\n\n        boolean isLeap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);\n        int maxDays = 0;\n\n        if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12)\n            maxDays = 31;\n        if (month == 4 || month == 6 || month == 9 || month == 11)\n            maxDays = 30;\n        if (month == 2 && !isLeap)\n            maxDays = 28;\n        if (month == 2 && isLeap)\n            maxDays = 29;\n\n        String status = \"INVALID\";\n        if (year >= 1 && maxDays > 0 && day >= 1 && day <= maxDays)\n            status = \"VALID\";\n\n        System.out.println(status);\n    }\n}"
  }
];
