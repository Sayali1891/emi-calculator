"use client";

import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const [emi, setEmi] = useState("");
  const [totalInterest, setTotalInterest] = useState("");
  const [totalPayment, setTotalPayment] = useState("");
  const [error, setError] = useState("");

  const calculateEMI = () => {
    setError("");

    const P = Number(amount);
    const R = Number(rate) / 12 / 100;
    const N = Number(years) * 12;

    if (!P || !R || !N) {
      setError("Please enter valid values.");
      return;
    }

    const EMI =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const totalPay = EMI * N;
    const totalInt = totalPay - P;

    setEmi(EMI.toFixed(2));
    setTotalInterest(totalInt.toFixed(2));
    setTotalPayment(totalPay.toFixed(2));
  };

  const resetFields = () => {
    setAmount("");
    setRate("");
    setYears("");
    setEmi("");
    setTotalInterest("");
    setTotalPayment("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-center mb-2">
          Smart EMI Calculator
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Calculate monthly EMI, total interest and repayment instantly.
        </p>

        <div className="space-y-4">

          <input
            type="number"
            placeholder="Loan Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Interest Rate (%)"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Loan Term (Years)"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {error && (
            <div className="text-red-600 text-center font-medium">
              {error}
            </div>
          )}

          <button
            onClick={calculateEMI}
            className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 transition"
          >
            Calculate EMI
          </button>

          <button
            onClick={resetFields}
            className="w-full border py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Reset
          </button>
        </div>

        {emi && (
          <div className="mt-8 space-y-4">

            <div className="bg-blue-50 p-4 rounded-xl">
              <h3 className="text-sm text-gray-600">
                Monthly EMI
              </h3>
              <p className="text-2xl font-bold">
                ₹ {emi}
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <h3 className="text-sm text-gray-600">
                Total Interest Payable
              </h3>
              <p className="text-2xl font-bold">
                ₹ {totalInterest}
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <h3 className="text-sm text-gray-600">
                Total Amount Payable
              </h3>
              <p className="text-2xl font-bold">
                ₹ {totalPayment}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="w-full border-2 border-black py-3 rounded-xl hover:bg-black hover:text-white transition">
              Built for Digital Heroes
            </button>
          </a>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p className="font-semibold">
            Sayali Hanumant Mehetre
          </p>
          <p>
            sayalimehetre1891@gmail.com
          </p>
        </div>

      </div>
    </main>
  );
}