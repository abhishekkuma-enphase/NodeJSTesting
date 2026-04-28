// describe -> to use to group related tests
// it -> define one test case
// test -> does same job as it
// expect -> to make assertions about the result of a test case -> It is a matchers library that provides various methods to compare the actual result with the expected result
// toBe -> to compare primitive values and check if they are the same. It is matchers. Matches String and number values
// toEqual -> to compare objects and arrays. It checks for deep equality, meaning it checks if the values of the properties are the same, not just the reference. It is matchers. Matches Object and Array values
// toBeNull -> to check if the value is null
// toBeUndefined -> to check if the value is undefined
// toBeTruthy -> to check if the value is truthy (not false, 0, '', null, undefined, or NaN)
// toBeFalsy -> to check if the value is falsy (false, 0, '', null, undefined, or NaN)
// toContain -> to check if an array contains a specific item
// toHaveLength -> to check the length of an array or string
// toMatch -> to check if a string matches a regular expression
// toThrow -> to check if a function throws an error when called
// toBeGreaterThan -> to check if a number is greater than another number
// toBeLessThan -> to check if a number is less than another number
// toBeCloseTo -> to check if a number is close to another number (useful for floating-point comparisons)
// toHaveBeenCalled -> to check if a mock function has been called
// toHaveBeenCalledWith -> to check if a mock function has been called with specific arguments
// toHaveBeenCalledTimes -> to check how many times a mock function has been called
// toHaveBeenLastCalledWith -> to check the arguments of the last call to a mock function
// toHaveBeenNthCalledWith -> to check the arguments of the nth call to a mock function
// toHaveReturnedWith -> to check if a mock function has returned a specific value
// toHaveReturnedTimes -> to check how many times a mock function has returned a value



import {
  getCourseAccessMessage
  getEnrollmentMessage,
} from "../src/01_first_test";

describe("getEnrollmentMessage", () => {
  test("returns 'Sold Out' when seat count is 0", () => {
    const result = getEnrollmentMessage(0);

    expect(result).toBe("Sold Out");
  });

  test("returns 'Only 1 seat left' when seat count is 1", () => {
    const result = getEnrollmentMessage(1);

    expect(result).toBe("Only 1 seat left");
  });

  test("returns more than 1 seats left when seat count is greater than 1", () => {
    const result = getEnrollmentMessage(11);

    expect(result).toBe("11 seats left");
  });
});

describe("getCourseAccessMessage", () => {
  test("returns 'Access Granted' when the user is paid", () => {
    const res = getCourseAccessMessage(true);

    expect(res).toBe("Access Granted");
  });

  test("returns 'Payment Required' when the user is not paid", () => {
    const res = getCourseAccessMessage(false);

    expect(res).toBe("Payment Required");
  });
});
