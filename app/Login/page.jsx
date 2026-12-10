"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../(Componant)/Container";
import cinnamon from "../../public/Cinnamon.png";

export const Login = () => {
  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  // Register state
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [regMessage, setRegMessage] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginMessage("Please enter both email and password.");
      return;
    }
    setLoginMessage("Login request submitted successfully.");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!regEmail.trim() || !regPassword.trim() || !firstName.trim()) {
      setRegMessage("Please fill out the required fields.");
      return;
    }
    if (!acceptedTerms) {
      setRegMessage("Please accept the Terms & Conditions.");
      return;
    }
    setRegMessage("Account registration submitted successfully.");
  };

  return (
    <div className="w-full bg-white">
      {/* 1. Breadcrumb Banner */}
      <section className="w-full bg-[#F2F2F3] p-40  relative ">
        <Container>
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-5xl font-bold text-[#222222] mb-2">
              Login Page
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base text-[#647589]">
              <Link href="/" className="hover:text-[#80B500] transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span>Pages</span>
              <span>&gt;</span>
              <span className="text-[#80B500] font-medium">Login</span>
            </div>
          </div>
        </Container>

        <Image
          src={cinnamon}
          alt="cinnamon"
          className=" absolute bottom-0 left-0 "
        />
      </section>

      {/* 2. Login & Register Two-Column Cards */}
      <section className="w-full py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Card: Login */}
            <div className="bg-white border border-gray-100 shadow-md rounded-xs p-6 sm:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#222222] mb-2">
                  Login
                </h2>
                <p className="text-xs sm:text-sm text-[#647589] max-w-sm mx-auto">
                  Please login using account detail bellow.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      setLoginMessage("");
                    }}
                    placeholder="Email Address"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      setLoginMessage("");
                    }}
                    placeholder="Password"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setLoginMessage("Password recovery link sent to your email.")
                    }
                    className="text-xs text-[#647589] hover:text-[#80B500] transition-colors cursor-pointer"
                  >
                    Forgot your password?
                  </button>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    type="submit"
                    className="min-w-36 bg-white hover:bg-[#80B500] text-[#222222] hover:text-white border border-[#80B500] text-sm font-semibold px-8 py-3 rounded-xs transition-colors duration-300 cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>

                {loginMessage && (
                  <p className="text-xs text-center text-[#80B500] font-medium pt-2">
                    {loginMessage}
                  </p>
                )}

                <p className="text-xs text-center text-[#647589] pt-4">
                  Don&apos;t Have an Account?{" "}
                  <a
                    href="#register-form"
                    className="text-[#80B500] font-medium hover:underline"
                  >
                    Register now
                  </a>
                </p>
              </form>
            </div>

            {/* Right Card: Register */}
            <div
              id="register-form"
              className="bg-white border border-gray-100 shadow-md rounded-xs p-6 sm:p-10"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#222222] mb-2">
                  Register
                </h2>
                <p className="text-xs sm:text-sm text-[#647589] max-w-sm mx-auto">
                  Create your account if you don&apos;t have one.
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => {
                      setRegEmail(e.target.value);
                      setRegMessage("");
                    }}
                    placeholder="Email Address"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => {
                      setRegPassword(e.target.value);
                      setRegMessage("");
                    }}
                    placeholder="Create password"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                  <p className="text-[11px] text-[#647589] mt-1.5">
                    Password must contain (8, letter, number)
                  </p>
                </div>

                <div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      setRegMessage("");
                    }}
                    placeholder="First Name"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full border border-gray-200 rounded-xs px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#647589] focus:outline-none focus:border-[#80B500]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#647589] pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setRegMessage("");
                    }}
                    className="mt-0.5 accent-[#80B500] rounded-xs cursor-pointer"
                  />
                  <span>I agree Terms &amp; Condition &amp; All Policy</span>
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#80B500] hover:bg-[#0A472E] text-white text-sm font-semibold py-3.5 rounded-xs transition-colors duration-300 cursor-pointer"
                  >
                    Create Account
                  </button>
                </div>

                {regMessage && (
                  <p className="text-xs text-center text-[#80B500] font-medium pt-2">
                    {regMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Login;