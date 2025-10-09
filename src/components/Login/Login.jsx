// import { useState } from "react";
// import Review from "../Review/Review";

// export default function Login() {
//   const [formData, setFormData] = useState({ username: "", password: "" });
//   const [token, setToken] = useState(null);
//   const [error, setError] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     try {
//       const response = await fetch("http://127.0.0.1:8001/api/auth/token/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error("Incorrect data");

//       // нужно сохранить данные  для формы
//       const data = await response.json();
//       setToken(data.auth_token);
//       localStorage.setItem('authToken', data.auth_token);

//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <>
//     <div className="flex flex-col items-center justify-center">
//       <h1 className="text-white text-5xl uppercase sm:text-8xl mt-[150px]">Enter your login.</h1>
//       <h3 className="text-lg text-zinc-400 mt-2 max-w-[300px]">You’re already registered 😎 — take a deep breath 😌, enter your login 🧑‍💻 and password 🔐, and let’s go 🚀!</h3>
//     </div>
//      <div className="max-w-md mx-auto  p-4 border rounded shadow mt-[150px]">
      
//       <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={formData.username}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <button type="submit" className="bg-blue-500 text-white p-2 rounded">
//           Login
//         </button>
//       </form>
//       {/* {token && <p className="mt-3 text-green-600">Токен: {token}</p>}
//       {error && <p className="mt-3 text-red-600">{error}</p>} */}
//     </div>
//     </>
   
//   );
// }

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Review from "../Review/Review";

const BASE_URL = "https://jenyatarasenko.pythonanywhere.com/api/";

export default function Login() {
  const [serverMessage, setServerMessage] = useState("");
  const [loggedUser, setLoggedUser] = useState("");
  const [token, setToken] = useState(null);

  // инициализация useForm
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm();

  // отправка формы
  const onSubmit = async (data) => {
    setServerMessage("");
    setLoggedUser("");

    try {
      const response = await fetch(`${BASE_URL}auth/token/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resBody = await response.json();
      console.log("Login response:", response.status, resBody);

      if (response.ok) {
        const authToken = resBody.auth_token;
        setToken(authToken);
        localStorage.setItem("authToken", authToken);
        setServerMessage("✅ Login successful! Welcome back!");
        setLoggedUser(data.username);
        reset();
      } else {
        if (resBody.non_field_errors) {
          // ошибка авторизации от DRF
          setServerMessage("⚠️ Incorrect username or password.");
        } else if (resBody.username) {
          setError("username", { message: resBody.username[0] });
        } else if (resBody.password) {
          setError("password", { message: resBody.password[0] });
        } else {
          setServerMessage("❌ Login failed. Try again later.");
        }
      }
    } catch (error) {
      console.error(error);
      setServerMessage("Ошибка подключения к серверу.");
    }
  };

  // сохраняет токен регестрированного юзера 
  // useEffect(() => {
  //   const savedToken = localStorage.getItem("authToken");
  //   if (savedToken) {
  //     setToken(savedToken);
  //   }
  // }, []);

  return (
    <>
      <div className="flex flex-col items-center justify-center text-center">
        <h1 className="text-white text-5xl uppercase sm:text-8xl mt-[150px]">
          Enter your login.
        </h1>
        <h3 className="text-lg text-zinc-400 mt-2 max-w-[400px]">
          You’re already registered 😎 — take a deep breath 😌, enter your
          login 🧑‍💻 and password 🔐, and let’s go 🚀!
        </h3>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 max-w-md mx-auto border p-6 rounded mt-20 bg-zinc-900 text-white"
      >
        {/* USERNAME */}
        <div className="flex flex-col">
          <input
            type="text"
            placeholder="Username"
            {...register("username", {
              required: "Enter your username",
              minLength: {
                value: 3,
                message: "The name must contain at least 3 characters.",
              },
            })}
            className="border border-zinc-700 p-2 rounded bg-zinc-800"
          />
          {errors.username && (
            <p className="text-red-400 text-sm mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="flex flex-col">
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Enter your password",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters.",
              },
            })}
            className="border border-zinc-700 p-2 rounded bg-zinc-800"
          />
          {errors.password && (
            <p className="text-red-400 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-600 transition text-white p-2 rounded mt-4"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Сообщение от сервера */}
      {serverMessage && (
        <div className="text-center mt-6">
          <p
            className={`text-lg ${
              serverMessage.includes("✅")
                ? "text-green-400"
                : "text-yellow-400"
            }`}
          >
            {serverMessage}
          </p>
          {loggedUser && serverMessage.includes("✅") && (
            <p className="text-zinc-400 text-sm mt-1">
              Welcome,{" "}
              <span className="text-white font-semibold">{loggedUser}{""} </span>!
            </p>
          )}
        </div>
      )}

      {/* пример, если хочешь показать компонент после входа */}
      {/* {token && (
        <div className="mt-10">
          <Review />
        </div>
      )} */}
    </>
  );
}
