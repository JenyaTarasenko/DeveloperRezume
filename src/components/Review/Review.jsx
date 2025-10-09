// import React, { useEffect } from "react";
// import { useForm } from "react-hook-form";


// const BASE_URL = "http://127.0.0.1:8001/api/";

// export default function Review({ token }) {

//   const { register, handleSubmit, reset } = useForm();
//   console.log("Received token:", token);
//   // Если токена нет, показываем сообщение
//   // const [successMessage, setSuccessMessage] = useState("");

//   // useEffect(()=>{
//   //   // если есть токкен 
//   //   if(token){
//   //     setSuccessMessage("Вы авторизованы 😎");
//   //   }
//   // }, [token])


//   if (!token) {
//     return <p className="text-center text-white mt-4">You must be logged in to leave a review 😎</p>;
//   }

//   const onSubmit = async (data) => {
//     try {
//       const response = await fetch(`${BASE_URL}create/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Token ${token}`, // токен авторизации
//         },
//         body: JSON.stringify(data),
//       });

//       if (!response.ok) {
//         const err = await response.json();
//         throw new Error(JSON.stringify(err));
//       }

//       setSuccessMessage("Отзыв успешно отправлен! ✅");
//       alert("Отзыв успешно отправлен!");
//       reset();
//     } catch (error) {
//       console.error(error);
//       alert("Ошибка при отправке отзыва: " + error.message);
//     }
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 max-w-md mx-auto mt-8 border p-4 rounded">
//       <input
//         type="text"
//         placeholder="Project name"
//         {...register("title", { required: true })}
//         className="border p-2 rounded"
//       />
//       <textarea
//         placeholder="Feedback"
//         {...register("message", { required: true })}
//         className="border p-2 rounded h-32"
//       />
//       <button 
//       type="submit" 
//       className="bg-blue-500 text-white p-2 rounded">
//       Submit a review
//       </button>
//       </form>
//     </>
   
//   );
// }


import React, { useState } from "react";
import { useForm } from "react-hook-form";

const BASE_URL = "https://jenyatarasenko.pythonanywhere.com/api/";

export default function Review({ token }) {
  const [successMessage, setSuccessMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Если пользователь не авторизован
  if (!token) {
    return (
      <p className="text-center text-white mt-8">
        ⚠️ You must be logged in to leave a review 😎
      </p>
    );
  }

  // Отправка отзыва
  const onSubmit = async (data) => {
    setSuccessMessage("");

    try {
      const response = await fetch(`${BASE_URL}create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Error while sending review");
      }

      setSuccessMessage("✅ Your review has been sent successfully!");
      reset(); // очищаем форму
    } catch (error) {
      console.error("Review submission error:", error);
      setSuccessMessage("❌ Failed to send review.");
    }
  };

  return (
    <>
    <h2 className="text-2xl font-bold mb-4 text-center text-white">Leave your review</h2>
    <div className="max-w-md mx-auto mt-12 border border-zinc-700 bg-zinc-900 p-6 rounded-lg shadow-lg text-white">
      

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Название проекта */}
        <div className="flex flex-col">
          <input
            type="text"
            placeholder="Project name"
            {...register("title", {
              required: "Project name is required",
              minLength: {
                value: 3,
                message: "Must contain at least 3 characters",
              },
            })}
            className="border border-zinc-700 bg-zinc-800 p-2 rounded"
          />
          {errors.title && (
            <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Отзыв */}
        <div className="flex flex-col">
          <textarea
            placeholder="Your feedback"
            {...register("message", {
              required: "Feedback text is required",
              minLength: {
                value: 10,
                message: "Please write at least 10 characters",
              },
            })}
            className="border border-zinc-700 bg-zinc-800 p-2 rounded h-32"
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-600 transition text-white p-2 rounded"
        >
          {isSubmitting ? "Sending..." : "Submit a review"}
        </button>
      </form>

      {/* Сообщение об успехе / ошибке */}
      {successMessage && (
        <p
          className={`text-center mt-4 ${
            successMessage.includes("✅")
              ? "text-green-400"
              : "text-red-400"
          }`}
        >
          {successMessage}
        </p>
      )}
    </div>
    </>
   
  );
}


