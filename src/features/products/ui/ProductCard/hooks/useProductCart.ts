import { useEffect, useRef, useState, MouseEvent } from "react";

import { useAppDispatch } from "@/app/store/hooks";

import { addToCart } from "@/features/cart/model/cart.thunks";
import { useToast } from "@/features/toast/model";

import { animateFlyToCart } from "@/shared/lib";

import type { ProductPreview } from "@/entities/products/model";
import { MIN_PRICE_CATEGORY } from "@/features/products/ui/constants";

export function useProductCard(product: ProductPreview, categoryId?: string | null) {
  const dispatch = useAppDispatch();
  const toast = useToast();

  const imgRef = useRef<HTMLImageElement | null>(null);
  const qtyRef = useRef<HTMLSpanElement | null>(null);

  const volumes = product.volumes ?? [];
  const [selected, setSelected] = useState<number | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [currentImage, setCurrentImage] = useState(product.image);

  useEffect(() => {
    const v = volumes.find((x) => x.value === selected);
    setCurrentImage(v?.image || product.image);
  }, [selected, volumes, product.image]);

  useEffect(() => {
    if (!volumes.length) {
      setSelected(null);
      setQty(1);
      return;
    }

    const pickMax = categoryId !== MIN_PRICE_CATEGORY;

    const selectedVolume = pickMax
      ? volumes.reduce((max, v) => (v.price > max.price ? v : max))
      : volumes.reduce((min, v) => (v.price < min.price ? v : min));

    setSelected(selectedVolume.value);
    setQty(1);
  }, [categoryId, volumes]);

  const selectedVolume = volumes.find((v) => v.value === selected);
  const unitPrice = selectedVolume?.price ?? product.price ?? 0;
  const totalPrice = unitPrice * qty;
  const canBuy = selectedVolume?.inStock !== false;

  const handleBuy = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!selected || !canBuy) return;

    animateFlyToCart(imgRef.current);

    dispatch(
      addToCart({
        productId: product.id,
        volumeValue: selected,
        qty,
      })
    );

    toast.success("Додано до кошика");
  };

  useEffect(() => {
    if (qtyRef.current) {
      qtyRef.current.classList.remove("bump");
      void qtyRef.current.offsetWidth;
      qtyRef.current.classList.add("bump");
    }
  }, [qty]);

  return {
    imgRef,
    qtyRef,
    selected,
    qty,
    currentImage,
    totalPrice,
    canBuy,
    productRating: product.rating ?? 0,
    productReviewsCount: product.reviewsCount ?? 0,

    handleSelectVolume: (v: number) => {
      setSelected(v);
      setQty(1);
    },

    handleDecrease: () => setQty((q) => Math.max(1, q - 1)),
    handleIncrease: () => setQty((q) => q + 1),

    handleBuy,
  };
}

export type UseProductCardResult = ReturnType<typeof useProductCard>;
