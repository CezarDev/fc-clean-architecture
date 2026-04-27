import Product from "./product";

describe("Product unit tests", () => {
  it("should add error to notification when id is empty", () => {
    const product = new Product("", "Product 1", 100);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.messages("product")).toContain("Id is required");
  });

  it("should add error to notification when name is empty", () => {
    const product = new Product("123", "", 100);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.messages("product")).toContain("Name is required");
  });

  it("should add error to notification when price is less than zero", () => {
    const product = new Product("123", "Name", -1);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.messages("product")).toContain(
      "Price must be greater than zero"
    );
  });

  it("should add both errors to notification when name is empty and price is negative", () => {
    const product = new Product("123", "", -1);
    const errors = product.notification.getErrors();
    expect(errors).toHaveLength(2);
    expect(errors.map((e) => e.message)).toContain("Name is required");
    expect(errors.map((e) => e.message)).toContain("Price must be greater than zero");
    expect(product.isValid()).toBe(false);
  });

  it("should be valid when all fields are correct", () => {
    const product = new Product("123", "Product 1", 100);
    expect(product.isValid()).toBe(true);
    expect(product.notification.hasErrors()).toBe(false);
  });

  it("should change name", () => {
    const product = new Product("123", "Product 1", 100);
    product.changeName("Product 2");
    expect(product.name).toBe("Product 2");
    expect(product.isValid()).toBe(true);
  });

  it("should add error to notification when changing to empty name", () => {
    const product = new Product("123", "Product 1", 100);
    product.changeName("");
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.messages("product")).toContain("Name is required");
  });

  it("should change price", () => {
    const product = new Product("123", "Product 1", 100);
    product.changePrice(150);
    expect(product.price).toBe(150);
    expect(product.isValid()).toBe(true);
  });

  it("should add error to notification when changing to negative price", () => {
    const product = new Product("123", "Product 1", 100);
    product.changePrice(-10);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.messages("product")).toContain(
      "Price must be greater than zero"
    );
  });
});
