window.EXAM_CONFIG = {
  "title": "Python Object-Oriented Programming (OOP) Practice",
  "badgeText": "PYTHON OOP",
  "language": "python",
  "durationMinutes": 60,
  "storageKeyPrefix": "python_oop_practice"
};

window.QUESTIONS = [
  {
    "id": "py_oop_mcq_1",
    "type": "mcq",
    "marks": 1,
    "title": "Q1 (MCQ) - Purpose of __init__ and self",
    "body": "<p>What is the primary role of the <code class='inline-code'>__init__</code> method and the <code class='inline-code'>self</code> parameter in a Python class?</p>",
    "options": [
      "__init__ destroys an object when it goes out of scope, and self refers to the parent class.",
      "__init__ initializes a newly created object's attributes, and self refers to the current instance.",
      "__init__ creates a static class variable, and self is a reserved keyword required by the compiler.",
      "__init__ must explicitly return the new instance using return self."
    ],
    "correctAnswer": 1,
    "expectedOutput": "__init__ initializes a newly created object's attributes, and self refers to the current instance.",
    "sampleSolution": "Correct Option: B\nExplanation: Python automatically calls __init__ right after creating an instance to set up its initial state, passing the instance itself as the first argument (conventionally named self)."
  },
  {
    "id": "py_oop_mcq_2",
    "type": "mcq",
    "marks": 1,
    "title": "Q2 (MCQ) - Class Attributes vs. Instance Attributes",
    "body": "<p>What will be printed when the following Python OOP code executes?</p>",
    "code": "class Counter:\n    count = 0\n\n    def __init__(self):\n        Counter.count += 1\n        self.instance_val = Counter.count\n\nc1 = Counter()\nc2 = Counter()\nc1.count = 10\nprint(c1.count, c2.count, Counter.count)",
    "options": [
      "10 10 10",
      "10 2 2",
      "2 2 2",
      "10 1 2"
    ],
    "correctAnswer": 1,
    "expectedOutput": "10 2 2",
    "sampleSolution": "Correct Option: B (10 2 2)\nExplanation: Creating c1 and c2 increments the class attribute Counter.count to 2. Executing c1.count = 10 creates a new instance attribute 'count' only on c1, leaving c2.count and Counter.count at 2."
  },
  {
    "id": "py_oop_mcq_3",
    "type": "mcq",
    "marks": 1,
    "title": "Q3 (MCQ) - Private Name Mangling (__balance)",
    "body": "<p>In Python, how does prefixing an attribute with double underscores (e.g., <code class='inline-code'>self.__balance</code>) affect access outside the class?</p>",
    "options": [
      "It makes the attribute completely impossible to read or modify from outside the class.",
      "It triggers a SyntaxError if accessed inside a subclass.",
      "Python name-mangles it to _ClassName__balance to discourage accidental external access.",
      "It automatically converts the attribute into a read-only @property."
    ],
    "correctAnswer": 2,
    "expectedOutput": "Python name-mangles it to _ClassName__balance to discourage accidental external access.",
    "sampleSolution": "Correct Option: C\nExplanation: Python performs name mangling on attributes starting with two leading underscores (and at most one trailing underscore), renaming __attr internally to _ClassName__attr."
  },
  {
    "id": "py_oop_mcq_4",
    "type": "mcq",
    "marks": 1,
    "title": "Q4 (MCQ) - Inheritance and super()",
    "body": "<p>Predict the exact output of the following inheritance snippet:</p>",
    "code": "class Vehicle:\n    def __init__(self, brand):\n        self.brand = brand\n\n    def info(self):\n        return f'Vehicle: {self.brand}'\n\nclass Car(Vehicle):\n    def __init__(self, brand, doors):\n        super().__init__(brand)\n        self.doors = doors\n\n    def info(self):\n        return f'{super().info()}, Doors: {self.doors}'\n\nc = Car('Honda', 4)\nprint(c.info())",
    "options": [
      "Vehicle: Honda",
      "Vehicle: Honda, Doors: 4",
      "TypeError: super() takes at least 1 argument",
      "Doors: 4"
    ],
    "correctAnswer": 1,
    "expectedOutput": "Vehicle: Honda, Doors: 4",
    "sampleSolution": "Correct Option: B (Vehicle: Honda, Doors: 4)\nExplanation: super().__init__(brand) sets self.brand = 'Honda', and super().info() calls Vehicle.info() before appending ', Doors: 4'."
  },
  {
    "id": "py_oop_mcq_5",
    "type": "mcq",
    "marks": 1,
    "title": "Q5 (MCQ) - Polymorphism and Operator Overloading",
    "body": "<p>Which magic (dunder) method must be defined in a class so that <code class='inline-code'>print(obj)</code> displays a custom human-readable string instead of a memory address?</p>",
    "options": [
      "__str__(self)",
      "__init__(self)",
      "__add__(self, other)",
      "__len__(self)"
    ],
    "correctAnswer": 0,
    "expectedOutput": "__str__(self)",
    "sampleSolution": "Correct Option: A (__str__(self))\nExplanation: print(obj) and str(obj) invoke the object's __str__ method to obtain a readable string representation."
  },
  {
    "id": "py_oop_prog_1",
    "type": "code",
    "marks": 3,
    "fileName": "student_grade.py",
    "title": "Q6 (Program) - Student Class & Grade Evaluator",
    "body": "<p>Create a class <code class='inline-code'>Student</code> with attributes <code class='inline-code'>name</code> and <code class='inline-code'>marks</code> (a list of 3 integers). Add two methods:</p><ul><li><code class='inline-code'>average()</code>: returns the average of the 3 marks.</li><li><code class='inline-code'>grade()</code>: returns <code class='inline-code'>\"A\"</code> if average &gt;= 80, <code class='inline-code'>\"B\"</code> if &gt;= 60, else <code class='inline-code'>\"C\"</code>.</li></ul><p>Read the student's name and 3 marks from input, create an object, and print <code class='inline-code'>&lt;name&gt; - Avg: &lt;avg&gt; - Grade: &lt;grade&gt;</code> (average formatted to 1 decimal place).</p>",
    "starterCode": "class Student:\n    def __init__(self, name, marks):\n        # Initialize attributes\n        pass\n\n    def average(self):\n        # Return average of marks\n        pass\n\n    def grade(self):\n        # Return 'A', 'B', or 'C'\n        pass\n\n# Sample test runner (feel free to test with custom values)\nname = input().strip() if False else \"Aarav\"\nmarks = [85, 90, 78]\ns = Student(name, marks)\nprint(f\"{s.name} - Avg: {s.average():.1f} - Grade: {s.grade()}\")\n",
    "sampleSolution": "class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def average(self):\n        return sum(self.marks) / len(self.marks)\n\n    def grade(self):\n        avg = self.average()\n        if avg >= 80:\n            return \"A\"\n        elif avg >= 60:\n            return \"B\"\n        else:\n            return \"C\"\n\nname = input().strip()\nmarks = list(map(int, input().split()))\ns = Student(name, marks)\nprint(f\"{s.name} - Avg: {s.average():.1f} - Grade: {s.grade()}\")"
  },
  {
    "id": "py_oop_prog_2",
    "type": "code",
    "marks": 3,
    "fileName": "bank_account.py",
    "title": "Q7 (Program) - Encapsulated BankAccount Class",
    "body": "<p>Create a class <code class='inline-code'>BankAccount</code> with owner <code class='inline-code'>holder</code> and private attribute <code class='inline-code'>__balance</code> (default <code class='inline-code'>0</code>). Implement:</p><ul><li><code class='inline-code'>deposit(amount)</code>: adds positive <code class='inline-code'>amount</code> to <code class='inline-code'>__balance</code>.</li><li><code class='inline-code'>withdraw(amount)</code>: deducts <code class='inline-code'>amount</code> if sufficient balance exists; otherwise prints <code class='inline-code'>Insufficient funds</code>.</li><li><code class='inline-code'>get_balance()</code>: returns current <code class='inline-code'>__balance</code>.</li></ul>",
    "starterCode": "class BankAccount:\n    def __init__(self, holder, balance=0):\n        self.holder = holder\n        self.__balance = balance\n\n    def deposit(self, amount):\n        # Add positive amount\n        pass\n\n    def withdraw(self, amount):\n        # Deduct if sufficient balance, else print 'Insufficient funds'\n        pass\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount(\"Saurav\", 1000)\nacc.deposit(500)\nacc.withdraw(1800)\nacc.withdraw(400)\nprint(f\"{acc.holder} Balance: {acc.get_balance()}\")\n",
    "sampleSolution": "class BankAccount:\n    def __init__(self, holder, balance=0):\n        self.holder = holder\n        self.__balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def withdraw(self, amount):\n        if amount <= self.__balance:\n            self.__balance -= amount\n        else:\n            print(\"Insufficient funds\")\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount(\"Saurav\", 1000)\nacc.deposit(500)\nacc.withdraw(1800)\nacc.withdraw(400)\nprint(f\"{acc.holder} Balance: {acc.get_balance()}\")"
  },
  {
    "id": "py_oop_prog_3",
    "type": "code",
    "marks": 3,
    "fileName": "employee_inheritance.py",
    "title": "Q8 (Program) - Single Inheritance: Employee & Manager",
    "body": "<p>Define a base class <code class='inline-code'>Employee</code> with <code class='inline-code'>name</code> and <code class='inline-code'>base_salary</code>, and a method <code class='inline-code'>total_pay()</code> returning <code class='inline-code'>base_salary</code>.</p><p>Create a subclass <code class='inline-code'>Manager(Employee)</code> that adds <code class='inline-code'>bonus</code> (using <code class='inline-code'>super().__init__()</code>) and overrides <code class='inline-code'>total_pay()</code> to return <code class='inline-code'>base_salary + bonus</code>.</p>",
    "starterCode": "class Employee:\n    def __init__(self, name, base_salary):\n        # Initialize name and base_salary\n        pass\n\n    def total_pay(self):\n        pass\n\nclass Manager(Employee):\n    def __init__(self, name, base_salary, bonus):\n        # Call super().__init__ and set bonus\n        pass\n\n    def total_pay(self):\n        pass\n\ne = Employee(\"Riya\", 40000)\nm = Manager(\"Kabir\", 60000, 15000)\nprint(e.name, e.total_pay())\nprint(m.name, m.total_pay())\n",
    "sampleSolution": "class Employee:\n    def __init__(self, name, base_salary):\n        self.name = name\n        self.base_salary = base_salary\n\n    def total_pay(self):\n        return self.base_salary\n\nclass Manager(Employee):\n    def __init__(self, name, base_salary, bonus):\n        super().__init__(name, base_salary)\n        self.bonus = bonus\n\n    def total_pay(self):\n        return super().total_pay() + self.bonus\n\ne = Employee(\"Riya\", 40000)\nm = Manager(\"Kabir\", 60000, 15000)\nprint(e.name, e.total_pay())\nprint(m.name, m.total_pay())"
  },
  {
    "id": "py_oop_prog_4",
    "type": "code",
    "marks": 3,
    "fileName": "shape_polymorphism.py",
    "title": "Q9 (Program) - Polymorphism Across Shape Classes",
    "body": "<p>Create two classes <code class='inline-code'>Rectangle(length, width)</code> and <code class='inline-code'>Circle(radius)</code>, each implementing an <code class='inline-code'>area()</code> method (use <code class='inline-code'>3.14</code> for pi). Store instances of both in a list and loop through them to print each shape's area rounded to 2 decimal places.</p>",
    "starterCode": "class Rectangle:\n    def __init__(self, length, width):\n        # Store dimensions\n        pass\n\n    def area(self):\n        pass\n\nclass Circle:\n    def __init__(self, radius):\n        # Store radius\n        pass\n\n    def area(self):\n        pass\n\nshapes = [Rectangle(5, 4), Circle(3)]\nfor s in shapes:\n    print(f\"Area: {s.area():.2f}\")\n",
    "sampleSolution": "class Rectangle:\n    def __init__(self, length, width):\n        self.length = length\n        self.width = width\n\n    def area(self):\n        return self.length * self.width\n\nclass Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    def area(self):\n        return 3.14 * self.radius * self.radius\n\nshapes = [Rectangle(5, 4), Circle(3)]\nfor s in shapes:\n    print(f\"Area: {s.area():.2f}\")"
  },
  {
    "id": "py_oop_prog_5",
    "type": "code",
    "marks": 3,
    "fileName": "vector_dunder.py",
    "title": "Q10 (Program) - Operator Overloading with __add__ and __str__",
    "body": "<p>Create a <code class='inline-code'>Vector2D(x, y)</code> class that overloads:</p><ul><li><code class='inline-code'>__add__(self, other)</code>: returns a new <code class='inline-code'>Vector2D(self.x + other.x, self.y + other.y)</code>.</li><li><code class='inline-code'>__str__(self)</code>: returns the string <code class='inline-code'>\"(x, y)\"</code>.</li></ul><p>Create <code class='inline-code'>v1 = Vector2D(2, 3)</code> and <code class='inline-code'>v2 = Vector2D(4, 7)</code>, add them using <code class='inline-code'>v1 + v2</code>, and print the result.</p>",
    "starterCode": "class Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        # Return a new Vector2D\n        pass\n\n    def __str__(self):\n        # Return '(x, y)'\n        pass\n\nv1 = Vector2D(2, 3)\nv2 = Vector2D(4, 7)\nv3 = v1 + v2\nprint(v3)\n",
    "sampleSolution": "class Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n\nv1 = Vector2D(2, 3)\nv2 = Vector2D(4, 7)\nv3 = v1 + v2\nprint(v3)"
  }
];
