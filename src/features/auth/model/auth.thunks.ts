import { createAsyncThunk } from "@reduxjs/toolkit";

import { appServices } from "@/app/services";

import type { LoginDTO } from "../application/dto/login.dto";
import type { RegisterDTO } from "../application/dto/register.dto";
import type { AuthSession } from "../domain/entities/authSession.entity";

export const restoreSession = createAsyncThunk<AuthSession | null>("auth/restoreSession", () =>
  appServices.auth.restoreSession()
);

export const login = createAsyncThunk<AuthSession, LoginDTO, { rejectValue: string }>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      return await appServices.auth.login(payload);
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : "Помилка входу");
    }
  }
);

export const register = createAsyncThunk<AuthSession, RegisterDTO, { rejectValue: string }>(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      return await appServices.auth.register(payload);
    } catch (e) {
      return rejectWithValue(e instanceof Error ? e.message : "Помилка реєстрації");
    }
  }
);

export const logout = createAsyncThunk("auth/logout", () => appServices.auth.logout());
