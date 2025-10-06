import React from "react";
import { useForm } from "react-hook-form";

const BASE_URL = "http://127.0.0.1:8001/api/";

export default function Review({ token }) {
  const { register, handleSubmit, reset } = useForm();
  console.log("Received token:", token);
  // Если токена нет, показываем сообщение
  if (!token) {
    return <p className="text-center text-red-500 mt-4">Вы должны войти в систему, чтобы оставить отзыв.</p>;
  }

  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${BASE_URL}create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`, // токен авторизации
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(JSON.stringify(err));
      }

      alert("Отзыв успешно отправлен!");
      reset();
    } catch (error) {
      console.error(error);
      alert("Ошибка при отправке отзыва: " + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 max-w-md mx-auto mt-8 border p-4 rounded">
      <input
        type="text"
        placeholder="Название отзыва"
        {...register("title", { required: true })}
        className="border p-2 rounded"
      />
      <textarea
        placeholder="Ваш отзыв"
        {...register("message", { required: true })}
        className="border p-2 rounded h-32"
      />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">
        Отправить отзыв
      </button>
    </form>
  );
}
