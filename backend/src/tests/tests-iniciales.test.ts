import { addCandidate } from "../application/services/candidateService";
import { validateCandidateData } from "../application/validator";
import { Candidate } from "../domain/models/Candidate";

const mockCandidateSave = jest.fn();

jest.mock("../application/validator", () => ({
  validateCandidateData: jest.fn(),
}));

jest.mock("../domain/models/Candidate", () => ({
  Candidate: jest.fn().mockImplementation((data) => ({
    ...data,
    education: [],
    workExperience: [],
    resumes: [],
    save: mockCandidateSave,
  })),
}));

describe("addCandidate", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should throw an error when candidate data validation fails", async () => {
    // Arrange
    const invalidCandidateData = {
      firstName: "John",
      lastName: "Doe",
      email: "invalid-email",
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {
      throw new Error("Invalid email");
    });

    // Act & Assert
    await expect(addCandidate(invalidCandidateData)).rejects.toThrow(
      "Invalid email"
    );
    expect(Candidate).not.toHaveBeenCalled();
  });

  test("should save a valid candidate successfully", async () => {
    // Arrange
    const validCandidateData = {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "612345678",
      address: "Calle Mayor 1",
    };

    const savedCandidate = {
      id: 123,
      ...validCandidateData,
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    mockCandidateSave.mockResolvedValue(savedCandidate);

    // Act
    const result = await addCandidate(validCandidateData);

    // Assert
    expect(validateCandidateData).toHaveBeenCalledWith(validCandidateData);
    expect(Candidate).toHaveBeenCalledWith(validCandidateData);
    expect(mockCandidateSave).toHaveBeenCalledTimes(1);
    expect(result).toEqual(savedCandidate);
  });
});