"use client";
import React, { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ProductDetailsView from "../(Componant)/ProductDetailsView";
import { allProducts } from "../(Componant)/productsData";

function ProductDetailsContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const product = useMemo(() => {
    return (
      allProducts.find((item) => String(item.id) === String(id)) ||
      allProducts[0]
    );
  }, [id]);

  return <ProductDetailsView product={product} />;
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={<div className="py-20 text-center text-sm">Loading...</div>}
    >
      <ProductDetailsContent />
    </Suspense>
  );
}