import { app, sequelize } from "../express";
import request from "supertest";
import ProductRepository from "../../product/repository/sequelize/product.repository";
import Product from "../../../domain/product/entity/product";

describe("E2E test for product", () => {
  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should list all products and return status 200", async () => {
    const repository = new ProductRepository();
    await repository.create(new Product("1", "Product A", 10.5));
    await repository.create(new Product("2", "Product B", 25));

    const listResponse = await request(app).get("/product").send();

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.products.length).toBe(2);

    const p1 = listResponse.body.products[0];
    expect(p1.name).toBe("Product A");
    expect(p1.price).toBe(10.5);

    const p2 = listResponse.body.products[1];
    expect(p2.name).toBe("Product B");
    expect(p2.price).toBe(25);
  });

  it("should return status 200 with empty list when no products exist", async () => {
    const listResponse = await request(app).get("/product").send();

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.products).toEqual([]);
  });
});
