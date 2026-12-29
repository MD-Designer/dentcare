import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    env: {
      NODE_ENV: "test",
      MONGODB_URI: "mongodb://localhost:27017/dentcare_test",
      JWT_SECRET: "test-secret-only-for-tests-0123456789",
      CLIENT_URL: "http://localhost:5173",
      IMAGEKIT_PUBLIC_KEY: "test-public",
      IMAGEKIT_PRIVATE_KEY: "test-private",
      IMAGEKIT_URL_ENDPOINT: "https://ik.imagekit.io/test",
    },
  },
});