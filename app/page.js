"use client";
import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState({
    price: 900000,
    downPercent: 25,
    rate: 6.5,
    term: 30,
    taxes: 12000,
    insurance: 2400,
    hoa: 600,
    rent: 5200,
    noi: 54000,
    cashflow: 18000,
    cashInvested: 250000,
  });

  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: parseFloat(e.target.value) || 0 });
  };

  const loanAmount = inputs.price * (1 - inputs.downPercent / 100);

  const monthlyRate = inputs.rate / 100 / 12;
  const numPayments = inputs.term * 12;

  const mortgage =
    monthlyRate === 0
      ? loanAmount / numPayments
      : loanAmount *
        (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);

  const monthlyTaxes = inputs.taxes / 12;
  const monthlyInsurance = inputs.insurance / 12;

  const totalMonthly =
    mortgage + monthlyTaxes + monthlyInsurance + inputs.hoa;

  const rentDiff = inputs.rent - totalMonthly;

  const capRate =
    inputs.price > 0 ? (inputs.noi / inputs.price) * 100 : 0;

  const coc =
    inputs.cashInvested > 0
      ? (inputs.cashflow / inputs.cashInvested) * 100
      : 0;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Property QuickCheck</h1>
      <p className="mb-6 text-gray-600">
        A fast first-pass real estate screening tool.
      </p>

      <div className="grid grid-cols-2 gap-4">
        {Object.keys(inputs).map((key) => (
          <div key={key}>
            <label className="text-sm capitalize">{key}</label>
            <input
              type="number"
              name={key}
              value={inputs[key]}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Results</h2>
        <p>Loan Amount: ${loanAmount.toFixed(0)}</p>
        <p>Monthly Mortgage: ${mortgage.toFixed(0)}</p>
        <p>Total Monthly Cost: ${totalMonthly.toFixed(0)}</p>
        <p>Rent Difference: ${rentDiff.toFixed(0)}</p>
        <p>Cap Rate: {capRate.toFixed(2)}%</p>
        <p>Cash-on-Cash: {coc.toFixed(2)}%</p>

        <p className="mt-4 font-bold">
          {rentDiff > 0
            ? "Buying appears cheaper than renting"
            : "Renting may be cheaper — review deal further"}
        </p>

        <p className="text-xs text-gray-500 mt-2">
          This is a screening tool, not full underwriting.
        </p>
      </div>
    </div>
  );
}