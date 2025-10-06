import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:8001/api/auth/token/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Неверные данные");

      // нужно сохранить форму для формы
      const data = await response.json();
      setToken(data.auth_token);
      localStorage.setItem('authToken', data.auth_token);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
    
    <h1 className="text-white text-5xl uppercase sm:text-8xl mt-[150px]">Enter your login.</h1>
     <div className="max-w-md mx-auto  p-4 border rounded shadow mt-[150px]">
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="username"
          placeholder="Имя пользователя"
          value={formData.username}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Войти
        </button>
      </form>
      {token && <p className="mt-3 text-green-600">Токен: {token}</p>}
      {error && <p className="mt-3 text-red-600">{error}</p>}
    </div>
    </>
   
  );
}
