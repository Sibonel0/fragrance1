"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
} from "firebase/auth";

import Image from "next/image";
// import { LoadingSpinner } from "../components/LoadingSpinner";

// Firebase config (kept as-is)
const firebaseConfig = {
  apiKey: "AIzaSyAsk4gAPsa0iBY0UVqHJvVYYFlzV449pe0",
  authDomain: "fragrance-c88f9.firebaseapp.com",
  projectId: "fragrance-c88f9",
  storageBucket: "fragrance-c88f9.firebasestorage.app",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

interface FormData {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const result = await getRedirectResult(auth);

        if (result?.user) {
          router.push("/");
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        }
      }
    };
    handleRedirect();
  }, [router]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);

      console.log(formData.email);
      console.log(formData.password);

      router.push("/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login attempt failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    console.log("loggging in");
    try {
      await signInWithRedirect(auth, googleProvider);

      router.push("/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);

        console.log(err.message);
      } else {
        setError("Login Failed!");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-rose-50 via-white to-orange-50 p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Branding Section */}
        <div className="hidden md:flex flex-col justify-center space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            Find Your{" "}
            <span className="bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              Signature Scent
            </span>
          </h1>
          <p className="text-gray-600 max-w-md">
            Experience the world of luxury fragrances curated for those who
            appreciate elegance.
          </p>

          <div className="relative w-80 h-96 rounded-3xl bg-white shadow-xl overflow-hidden">
            <Image
              src="/perfume.png"
              alt="Luxury perfume bottle"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right Login Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 w-full max-w-md mx-auto">
          <h2 className="text-3xl font-semibold mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-6">Sign in to continue your journey</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="rounded-lg bg-red-50 text-red-600 px-4 py-2 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium" htmlFor="password">
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className="text-sm text-pink-500 hover:underline"
                >
                  Forgot?
                </a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="rounded border-gray-300"
              />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Keep me signed in
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-linear-to-r from-pink-500 to-orange-500 text-white font-semibold shadow-lg hover:opacity-90 transition disabled:opacity-60"
            >
              {isLoading ? "Logging you in" : "Sign In"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="grow h-px bg-gray-200" />
            <span className="px-3 text-sm text-gray-400">or</span>
            <div className="grow h-px bg-gray-200" />
          </div>

          <div className="space-y-3">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 border rounded-xl py-3 hover:bg-gray-50 transition"
              onClick={handleGoogleLogin}
            >
              <Image src="/google.svg" alt="Google" width={20} height={20} />
              Continue with Google
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-pink-500 font-medium hover:underline"
            >
              Sign up free
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
