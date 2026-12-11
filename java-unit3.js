window.QUESTIONS = [
  {
    type: "mcq",
    prompt: "Which keyword is used inside a Java constructor or instance method to refer to the current object's instance variables when shadowed by parameters?",
    code: "public class Student {\n  private String name;\n  public Student(String name) {\n    // Assign parameter to instance variable\n  }\n}",
    options: ["super", "this", "self", "static"],
    answer: 1,
    explanation: "The 'this' keyword refers to the current instance of the class, resolving naming conflicts between instance variables and parameters."
  },
  {
    type: "frq",
    prompt: "Write a complete <code>Battery</code> class with a private double <code>chargeLevel</code> (0.0 to 100.0), a constructor that initializes it, and a <code>drain(double amount)</code> method that reduces chargeLevel without letting it drop below 0.0.",
    starterCode: "public class Battery {\n  // Instance variable\n\n  // Constructor\n\n  // drain method\n\n}",
    sampleSolution: "public class Battery {\n  private double chargeLevel;\n\n  public Battery(double initialCharge) {\n    this.chargeLevel = initialCharge;\n  }\n\n  public void drain(double amount) {\n    chargeLevel -= amount;\n    if (chargeLevel < 0.0) {\n      chargeLevel = 0.0;\n    }\n  }\n}"
  }
];
