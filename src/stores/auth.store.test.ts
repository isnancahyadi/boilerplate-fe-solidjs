import { beforeEach, describe, expect, it } from "vitest";

import { authStore, clearAuth, setPermissions, setUser, type UserProfile } from "./auth.store";

describe("authStore (Dual-Scenario)", () => {
  const dummyUser: UserProfile = {
    id: "usr-001",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    avatar: "https://example.com/avatar.png",
  };

  beforeEach(() => {
    // Reset state store sebelum setiap skenario pengujian
    clearAuth();
  });

  describe("Positive Scenarios (Happy Path)", () => {
    it("[POS-01] kondisi awal store harus memiliki user null, permissions kosong, dan isAuthenticated false", () => {
      expect(authStore.user).toBeNull();
      expect(authStore.permissions).toEqual([]);
      expect(authStore.isAuthenticated).toBe(false);
    });

    it("[POS-02] setUser dengan profil valid harus memperbarui user dan mengaktifkan isAuthenticated", () => {
      setUser(dummyUser);

      expect(authStore.user).toEqual(dummyUser);
      expect(authStore.isAuthenticated).toBe(true);
    });

    it("[POS-03] setPermissions harus menyimpan daftar hak akses dengan benar", () => {
      const permissions: Array<string> = ["dashboard.view", "user.create", "user.update"];
      setPermissions(permissions);

      expect(authStore.permissions).toEqual(permissions);
      expect(authStore.permissions).toHaveLength(3);
    });

    it("[POS-04] clearAuth harus mereset seluruh state sesi ke nilai default", () => {
      setUser(dummyUser);
      setPermissions(["admin.all"]);
      expect(authStore.isAuthenticated).toBe(true);

      clearAuth();

      expect(authStore.user).toBeNull();
      expect(authStore.permissions).toEqual([]);
      expect(authStore.isAuthenticated).toBe(false);
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] setUser(null) secara eksplisit harus menonaktifkan isAuthenticated", () => {
      setUser(dummyUser);
      expect(authStore.isAuthenticated).toBe(true);

      setUser(null);

      expect(authStore.user).toBeNull();
      expect(authStore.isAuthenticated).toBe(false);
    });

    it("[NEG-02] setPermissions dengan array kosong harus berjalan stabil tanpa merusak state lain", () => {
      setUser(dummyUser);
      setPermissions([]);

      expect(authStore.permissions).toEqual([]);
      expect(authStore.user).toEqual(dummyUser);
      expect(authStore.isAuthenticated).toBe(true);
    });
  });
});
