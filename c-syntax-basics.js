window.QUESTIONS = [
  {
    type: "mcq",
    prompt: "What is the exact output of the following C code snippet?",
    code: "#include <stdio.h>\nint main() {\n  printf(\"Hello\\tC\\nWorld\");\n  return 0;\n}",
    options: [
      "Hello\tC\nWorld",
      "Hello    C (followed by World on a new line)",
      "HelloCWorld",
      "Compilation Error"
    ],
    answer: 1,
    explanation: "\\t inserts a horizontal tab space, and \\n moves the cursor to a new line."
  },
  {
    type: "frq",
    prompt: "Write a complete C program that reads an integer temperature in Celsius from the user and prints the equivalent Fahrenheit value using <code>F = (C * 9.0 / 5.0) + 32</code> formatted to 2 decimal places.",
    starterCode: "#include <stdio.h>\n\nint main() {\n  // Write your code here\n  return 0;\n}",
    sampleSolution: "#include <stdio.h>\n\nint main() {\n  int celsius;\n  scanf(\"%d\", &celsius);\n  double fahrenheit = (celsius * 9.0 / 5.0) + 32.0;\n  printf(\"%.2f\\n\", fahrenheit);\n  return 0;\n}"
  }
];
