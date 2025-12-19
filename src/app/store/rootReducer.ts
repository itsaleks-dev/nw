import { combineReducers } from "@reduxjs/toolkit";

import { authReducer } from "@/features/auth/model/auth.slice";
import { authUIReducer } from "@/features/auth/model/authUI.slice";
import { consultationUIReducer } from "@/features/consultation";
import { cartReducer } from "@/features/cart/model";
import { cartUIReducer } from "@/features/cart/model";
import { productReducer } from "@/features/products/model/product.slice";
import { searchReducer } from "@/features/search/model";
import { burgerUIReducer } from "@/features/burger/model/burgerUI.slice";
import { menuUIReducer } from "@/features/menu/model";
import { categoryReducer } from "@/features/categories/model";

export const rootReducer = combineReducers({
  auth: authReducer,
  authUI: authUIReducer,
  consultationUI: consultationUIReducer,
  cart: cartReducer,
  cartUI: cartUIReducer,
  product: productReducer,
  search: searchReducer,
  burgerUI: burgerUIReducer,
  menuUI: menuUIReducer,
  category: categoryReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
