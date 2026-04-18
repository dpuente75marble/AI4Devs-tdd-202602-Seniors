# Initial Prompts - LTI Testing Exercise

## Prompt 1 - Service Analysis

You are an expert in JavaScript/TypeScript testing using Jest.

Analyze the candidate insertion functionality of the LTI project, focusing on the `addCandidate` function in the backend.

I want you to identify:

* the responsibilities of the function
* which parts correspond to input validation or data reception
* which parts correspond to persistence or database storage
* the minimum set of unit tests required to properly cover both behavior families

Project context:

* backend built with Node.js and TypeScript
* testing with Jest and ts-jest
* focus on unit testing (no real database usage)
* persistence should be mocked if involved
* relevant edge cases that should be considered (invalid email, missing fields, etc.)

Return a concise and clear proposal of relevant test cases.


---

## Prompt 2 - Validation Test Generation

You are an expert in testing with Jest.

Based on the `addCandidate` function, generate a unit test that verifies that when data validation fails, the function throws an error and does not attempt to create or save the candidate.

Apply best practices:
- descriptive test name
- Arrange / Act / Assert pattern
- proper use of mocks
- clean and maintainable test

The test should follow a structure similar to:

describe("addCandidate - validation", () => {
  test("should throw an error when validation fails", async () => {
    // Arrange
    // Act
    // Assert
  });
});

Do not use real database connections. Mock all dependencies.

---

## Prompt 3 - Persistence Test Generation

You are an expert in testing with Jest.

Based on the `addCandidate` function, generate a unit test that verifies that when candidate data is valid, the input is validated, the `Candidate` entity is created, the save operation is executed, and the saved candidate is returned.

Apply best practices:
- descriptive test name
- Arrange / Act / Assert pattern
- persistence mocking
- no real database interaction

The test should follow a structure similar to:

describe("addCandidate - persistence", () => {
  test("should save a valid candidate successfully", async () => {
    // Arrange
    // Act
    // Assert
  });
});

Ensure mocks are used for the model and validation logic.

---

## Prompt 4 - Review and Improvement

Review the generated test suite for `addCandidate` and validate that:

* it covers the two required families: input validation and persistence
* it does not depend on a real database
* mocks are correctly used
* test names are clear and descriptive
* the suite is simple, correct, and sufficient for an initial delivery
* edge cases have been considered where relevant
