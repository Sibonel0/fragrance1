"use client";

import React from "react";
import { FeaturedProducts } from "../components/FeaturedProducts";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

const Products = () => {
  return (
    <div>
      <Header />
      <FeaturedProducts />
      <Footer />
    </div>
  );
};

export default Products;
