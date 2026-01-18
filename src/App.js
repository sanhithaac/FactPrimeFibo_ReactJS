import React, { useState } from 'react';
import { Zap, CheckCircle, XCircle } from 'lucide-react';

export default function MathOperations() {
  const [number, setNumber] = useState('');
  const [activeTab, setActiveTab] = useState('factorial');
  const [result, setResult] = useState(null);

  const factorial = (n) => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

  const fibonacci = (n) => {
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
      fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
  };

  const calculate = () => {
    const num = parseInt(number);
    if (isNaN(num) || num < 0) {
      setResult({ error: 'Please enter a valid positive number' });
      return;
    }

    switch (activeTab) {
      case 'factorial':
        if (num > 170) {
          setResult({ error: 'Number too large for factorial' });
        } else {
          setResult({ value: factorial(num) });
        }
        break;
      case 'prime':
        setResult({ value: isPrime(num), isPrime: true });
        break;
      case 'fibonacci':
        if (num > 50) {
          setResult({ error: 'Please enter a number ≤ 50' });
        } else if (num === 0) {
          setResult({ error: 'Please enter a number > 0' });
        } else {
          setResult({ value: fibonacci(num), isFib: true });
        }
        break;
    }
  };

  const tabs = [
    { id: 'factorial', label: 'Factorial', emoji: '!' },
    { id: 'prime', label: 'Prime Check', emoji: '🔍' },
    { id: 'fibonacci', label: 'Fibonacci', emoji: '🌀' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-orange-100 p-4 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-rose-500 to-orange-500 p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            
            <h1 className="text-4xl font-bold text-white">Math Operations</h1>
          </div>
          <p className="text-rose-100">Explore factorial, prime, and fibonacci</p>
        </div>

        <div className="p-8">
          <div className="flex gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setResult(null);
                }}
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg scale-105'
                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                }`}
              >
                {tab.emoji} {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <input
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder={`Enter a number...`}
              className="w-full px-6 py-4 text-2xl text-center border-3 border-rose-200 rounded-2xl focus:outline-none focus:border-rose-400 transition-all bg-rose-50/30"
            />

            <button
              onClick={calculate}
              className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              Calculate
            </button>

            {result && (
              <div className={`rounded-2xl p-6 ${result.error ? 'bg-red-50 border-2 border-red-200' : 'bg-gradient-to-r from-rose-50 to-orange-50 border-2 border-rose-200'}`}>
                {result.error ? (
                  <p className="text-red-600 text-center font-semibold">{result.error}</p>
                ) : result.isPrime ? (
                  <div className="text-center">
                    <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl ${result.value ? 'bg-green-100' : 'bg-gray-100'}`}>
                      {result.value ? (
                        <>
                          <CheckCircle className="text-green-600" size={32} />
                          <span className="text-2xl font-bold text-green-700">{number} is PRIME! </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="text-gray-600" size={32} />
                          <span className="text-2xl font-bold text-gray-700">{number} is NOT prime</span>
                        </>
                      )}
                    </div>
                  </div>
                ) : result.isFib ? (
                  <div>
                    <p className="text-rose-800 font-semibold mb-4 text-center">
                      First {number} Fibonacci Numbers:
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {result.value.map((num, idx) => (
                        <div
                          key={idx}
                          className="bg-white px-4 py-2 rounded-xl shadow-md border-2 border-rose-300"
                        >
                          <span className="font-bold text-rose-700">{num}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-rose-700 mb-3 font-semibold">Factorial Result:</p>
                    <p className="text-5xl font-bold text-rose-600">{result.value.toExponential(2)}</p>
                    <p className="text-sm text-rose-500 mt-2">{number}! = {result.value.toLocaleString()}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}