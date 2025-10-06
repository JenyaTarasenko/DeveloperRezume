import React from "react";
import { useForm } from "react-hook-form";

const BASE_URL = "http://127.0.0.1:8001/api/";

export default function Register() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${BASE_URL}auth/users/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Регистрация прошла успешно!");
        reset();
      } else {
        const err = await response.json();
        console.error(err);
        alert("Ошибка регистрации: " + JSON.stringify(err));
      }
    } catch (error) {
      console.error(error);
      alert("Ошибка при регистрации");
    }
  };

  return (
    <>
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-white text-5xl uppercase sm:text-8xl mt-[150px]">Hello friend, register and leave your review</h1>
      <h3 className="text-lg text-zinc-400 mt-2 max-w-[300px]">I hope your review will be positive</h3>
    </div>
    
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 max-w-md mx-auto border p-4 rounded mt-20"
    >

      <input
        type="text"
        placeholder="Имя пользователя"
        {...register("username", { required: true })}
        className="border p-2 rounded"
      />
      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: true })}
        className="border p-2 rounded"
      />
      <input
        type="password"
        placeholder="Пароль"
        {...register("password", { required: true })}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Зарегистрироваться
      </button>
    </form>
    </>
   
  );
}
