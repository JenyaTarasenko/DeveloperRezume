import React, { useEffect } from 'react';

function TestEnvTest() {
  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL;
    console.log("🔍 BASE_URL из .env:", baseUrl);
  }, []);

  return (
    <div className="p-4 text-white">
      <h1>Проверка переменной окружения</h1>
      <p>Открой консоль браузера, чтобы увидеть BASE_URL из .env</p>
    </div>
  );
}

export default TestEnvTest;
