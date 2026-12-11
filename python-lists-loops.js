window.QUESTIONS = [
  {
    type: "mcq",
    prompt: "What is the output of the following Python code?",
    code: "nums = [10, 20, 30, 40, 50]\ntotal = 0\nfor x in nums[1:4]:\n    total += x\nprint(total)",
    options: ["60", "90", "100", "150"],
    answer: 1,
    explanation: "nums[1:4] slices elements at indices 1, 2, and 3, which are [20, 30, 40]. Their sum is 90."
  },
  {
    type: "mcq",
    prompt: "Which of the following causes an <code>IndexError</code> when iterating over a list <code>items</code> of length 5?",
    code: "items = ['a', 'b', 'c', 'd', 'e']",
    options: [
      "for i in range(len(items)):",
      "for i in range(len(items) - 1):",
      "for i in range(1, len(items) + 1):",
      "for x in items:"
    ],
    answer: 2,
    explanation: "range(1, len(items) + 1) generates indices 1, 2, 3, 4, and 5. Accessing items[5] raises an IndexError because valid indices are 0 to 4."
  },
  {
    type: "frq",
    prompt: "Write a Python function <code>filter_even_squares(numbers)</code> that takes a list of integers and returns a new list containing the squares of only the even numbers in <code>numbers</code>.",
    starterCode: "def filter_even_squares(numbers):\n    # Write your code here\n    pass",
    sampleSolution: "def filter_even_squares(numbers):\n    result = []\n    for n in numbers:\n        if n % 2 == 0:\n            result.append(n ** 2)\n    return result"
  },
  {
    type: "frq",
    prompt: "Debug and rewrite the function below so that it doubles every element inside the list <code>data</code> in-place without raising an error or failing to update the list.",
    code: "def double_in_place(data):\n    for item in data:\n        item = item * 2\n    return data",
    starterCode: "def double_in_place(data):\n    # Fix the loop to modify elements in-place\n    ",
    sampleSolution: "def double_in_place(data):\n    for i in range(len(data)):\n        data[i] = data[i] * 2\n    return data"
  }
];
