"use client";
import Cookies from "js-cookie";

// Mock database for users
export let USERS = [];

export const registerUser = (userData) => {
  USERS.push(userData);
  Cookies.set("user", JSON.stringify(userData), { expires: 1 });
};

export const loginUser = (email, password) => {
  const user = USERS.find((u) => u.email === email && u.password === password);
  if (user) {
    Cookies.set("user", JSON.stringify(user), { expires: 1 });
    return true;
  }
  return false;
};

export const getCurrentUser = () => {
  if (typeof window === "undefined") return null;
  const cookie = Cookies.get("user");
  return cookie ? JSON.parse(cookie) : null;
};

export const logoutUser = () => {
  Cookies.remove("user");
};
