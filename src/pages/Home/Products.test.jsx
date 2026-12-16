import { it, expect, describe, vi } from "vitest";
import { Products } from "./Products";
import userEvent from '@testing-library/user-event';
import { render, screen } from "@testing-library/react";
import axios from 'axios';

vi.mock('axios');

describe("Product component", () => {
  it("Component is displayed correctly", async () => {
    const product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    const loadCart = vi.fn();
    vi.mocked(axios.post).mockResolvedValue({});
    render(<Products product={product} loadCart={loadCart} />);
    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs"),
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('product-image'),
    ).toHaveAttribute('src','images/products/athletic-cotton-socks-6-pairs.jpg');

    const user = userEvent.setup();
    const addToCartButton = screen.getByTestId('addToCartButton');
    await user.click(addToCartButton);

    expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
      productId: product.id,
      quantity: 1,
    });
  });
});
