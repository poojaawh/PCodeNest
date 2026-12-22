window.EXAM_CONFIG = {
  "title": "Python Tuples (Grade 7)",
  "badgeText": "PYTHON TUPLES",
  "language": "python",
  "durationMinutes": 45,
  "storageKeyPrefix": "python_tuples_grade7"
};

window.QUESTIONS = [
  {
    "id": "py_tup_mcq_1",
    "type": "mcq",
    "marks": 1,
    "title": "Q1 (MCQ) - Creating a Single-Item Tuple",
    "body": "<p>Which of the following correctly creates a tuple containing only the number <code class='inline-code'>5</code>?</p>",
    "options": [
      "t = (5)",
      "t = (5,)",
      "t = [5]",
      "t = tuple(5)"
    ],
    "correctAnswer": "B",
    "explanation": "A trailing comma is required so Python treats (5,) as a tuple instead of the integer 5 inside parentheses."
  },
  {
    "id": "py_tup_mcq_2",
    "type": "mcq",
    "marks": 1,
    "title": "Q2 (MCQ) - Counting Values with count()",
    "body": "<p>What does the code below print?</p>",
    "code": "colors = ('red', 'blue', 'red', 'green', 'red')\nprint(colors.count('red'))",
    "options": [
      "2",
      "3",
      "0",
      "5"
    ],
    "correctAnswer": "B",
    "explanation": "The count() method returns how many times 'red' appears in the tuple, which is 3."
  },
  {
    "id": "py_tup_mcq_3",
    "type": "mcq",
    "marks": 1,
    "title": "Q3 (MCQ) - Finding Position with index()",
    "body": "<p>What is the output of this snippet?</p>",
    "code": "nums = (10, 20, 30, 20, 40)\nprint(nums.index(20))",
    "options": [
      "1",
      "2",
      "3",
      "[1, 3]"
    ],
    "correctAnswer": "A",
    "explanation": "index() returns the 0-based position of the first matching item, so 20 is found at index 1."
  },
  {
    "id": "py_tup_mcq_4",
    "type": "mcq",
    "marks": 1,
    "title": "Q4 (MCQ) - Built-in Functions on Tuples",
    "body": "<p>What does <code class='inline-code'>len(scores) + min(scores)</code> evaluate to?</p>",
    "code": "scores = (12, 8, 20, 15)",
    "options": [
      "12",
      "24",
      "20",
      "16"
    ],
    "correctAnswer": "A",
    "explanation": "len(scores) is 4 and min(scores) is 8, so 4 + 8 equals 12."
  },
  {
    "id": "py_tup_mcq_5",
    "type": "mcq",
    "marks": 1,
    "title": "Q5 (MCQ) - Tuple Immutability",
    "body": "<p>What happens when you run <code class='inline-code'>days[0] = 'Sun'</code> on the tuple <code class='inline-code'>days = ('Mon', 'Tue', 'Wed')</code>?</p>",
    "options": [
      "It changes 'Mon' to 'Sun'",
      "It adds 'Sun' to the start of the tuple",
      "It raises a TypeError because tuples cannot be modified",
      "It deletes 'Mon' from the tuple"
    ],
    "correctAnswer": "C",
    "explanation": "Tuples are immutable in Python, so assigning a new value to an index raises a TypeError."
  },
  {
    "id": "py_tup_prog_1",
    "type": "code",
    "marks": 3,
    "fileName": "tuple_stats.py",
    "title": "Q6 (Program) - Count, Highest, Lowest & Total Marks",
    "body": "<p>Given the tuple <code class='inline-code'>marks = (78, 92, 65, 92, 84)</code>, use built-in tuple functions (<code class='inline-code'>len()</code>, <code class='inline-code'>max()</code>, <code class='inline-code'>min()</code>, and <code class='inline-code'>sum()</code>) to print:</p><ul><li>Total number of subjects</li><li>Highest mark</li><li>Lowest mark</li><li>Sum of all marks</li></ul>",
    "starterCode": "marks = (78, 92, 65, 92, 84)\n# Use len(), max(), min(), and sum() below\n",
    "sampleSolution": "marks = (78, 92, 65, 92, 84)\nprint(\"Count:\", len(marks))\nprint(\"Highest:\", max(marks))\nprint(\"Lowest:\", min(marks))\nprint(\"Total:\", sum(marks))"
  },
  {
    "id": "py_tup_prog_2",
    "type": "code",
    "marks": 3,
    "fileName": "fruit_lookup.py",
    "title": "Q7 (Program) - Search a Fruit Using count() and index()",
    "body": "<p>Create the tuple <code class='inline-code'>fruits = ('apple', 'mango', 'banana', 'apple', 'orange')</code>. Read a fruit name from the user with <code class='inline-code'>input()</code>. Use <code class='inline-code'>count()</code> to check how many times it appears. If the count is greater than 0, also print its first position using <code class='inline-code'>index()</code>; otherwise print <code class='inline-code'>Not found</code>.</p>",
    "starterCode": "fruits = ('apple', 'mango', 'banana', 'apple', 'orange')\nname = input().strip().lower()\n# Use count() and index() below\n",
    "sampleSolution": "fruits = ('apple', 'mango', 'banana', 'apple', 'orange')\nname = input().strip().lower()\ntimes = fruits.count(name)\nif times > 0:\n    print(\"Count:\", times)\n    print(\"First index:\", fruits.index(name))\nelse:\n    print(\"Not found\")"
  },
  {
    "id": "py_tup_prog_3",
    "type": "code",
    "marks": 3,
    "fileName": "sort_temperatures.py",
    "title": "Q8 (Program) - Sort Tuple Values with sorted() and tuple()",
    "body": "<p>Given <code class='inline-code'>temps = (31, 24, 29, 19, 35)</code>, use <code class='inline-code'>sorted()</code> and <code class='inline-code'>tuple()</code> to create and print two new tuples: one in ascending order and one in descending order (<code class='inline-code'>reverse=True</code>).</p>",
    "starterCode": "temps = (31, 24, 29, 19, 35)\n# Create ascending and descending tuples using tuple() and sorted()\n",
    "sampleSolution": "temps = (31, 24, 29, 19, 35)\nasc = tuple(sorted(temps))\ndesc = tuple(sorted(temps, reverse=True))\nprint(\"Ascending:\", asc)\nprint(\"Descending:\", desc)"
  },
  {
    "id": "py_tup_prog_4",
    "type": "code",
    "marks": 3,
    "fileName": "build_tuple.py",
    "title": "Q9 (Program) - Convert User Input Into a Tuple",
    "body": "<p>Read a line of space-separated city names using <code class='inline-code'>input()</code>, convert them into a tuple using <code class='inline-code'>tuple()</code>, and print the tuple along with its item count using <code class='inline-code'>len()</code>.</p>",
    "starterCode": "line = input().strip()\n# Split line, convert with tuple(), and print tuple + len()\n",
    "sampleSolution": "line = input().strip()\ncities = tuple(line.split())\nprint(\"Cities:\", cities)\nprint(\"Total:\", len(cities))"
  },
  {
    "id": "py_tup_prog_5",
    "type": "code",
    "marks": 3,
    "fileName": "pair_players.py",
    "title": "Q10 (Program) - Pair Names and Points with zip() and tuple()",
    "body": "<p>Given <code class='inline-code'>players = ('Aarav', 'Diya', 'Kabir')</code> and <code class='inline-code'>points = (18, 25, 21)</code>, combine them into a tuple of pairs using <code class='inline-code'>tuple(zip(players, points))</code>, print the paired tuple, and print the highest score using <code class='inline-code'>max(points)</code>.</p>",
    "starterCode": "players = ('Aarav', 'Diya', 'Kabir')\npoints = (18, 25, 21)\n# Combine with tuple(zip(...)) and print highest score with max()\n",
    "sampleSolution": "players = ('Aarav', 'Diya', 'Kabir')\npoints = (18, 25, 21)\npairs = tuple(zip(players, points))\nprint(\"Pairs:\", pairs)\nprint(\"Top score:\", max(points))"
  }
];
