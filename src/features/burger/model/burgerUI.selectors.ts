import type { RootState } from "@/app/store";

const selectBurgerState = (state: RootState) => state.burgerUI;

export const selectBurgerOpen = (state: RootState) => selectBurgerState(state).open;

export const selectBurgerExpanded = (state: RootState) => selectBurgerState(state).expanded;
