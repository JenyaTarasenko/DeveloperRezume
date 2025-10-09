  // import React from "react";
  // import { useForm } from "react-hook-form";

  // const BASE_URL = "http://127.0.0.1:8001/api/";

  // export default function Register() {
  //   const { register, handleSubmit, reset } = useForm();

  //   const onSubmit = async (data) => {
  //     try {
  //       const response = await fetch(`${BASE_URL}auth/users/`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(data),
  //       });

  //       if (response.ok) {
  //         alert("Регистрация прошла успешно!");
  //         reset();
  //       } else {
  //         const err = await response.json();
  //         console.error(err);
  //         alert("Ошибка регистрации: " + JSON.stringify(err));
          
  //         if (err.username) {
  //           alert(err.username[0]); // <-- покажет "Пользователь с таким именем уже существует."
  //         } else if (err.email) {
  //           alert(err.email[0]);
  //         } else if (err.password) {
  //           alert(err.password[0]);
  //         } else {
  //           alert("Ошибка регистрации: " + JSON.stringify(err));
  //         }
  //       }
  //     } catch (error) {
  //       console.error(error);
  //       alert("Ошибка при регистрации");
  //     }
  //   }; 

  //   return (
  //     <>
  //     <div className="flex flex-col items-center justify-center">
  //       <h1 className="text-white text-5xl uppercase sm:text-8xl mt-[150px]">Hello friend, register and leave your review</h1>
  //       <h3 className="text-lg text-zinc-400 mt-2 max-w-[300px]">I hope your review will be positive 😄✨</h3>
  //     </div>
      
  //     <form
  //       onSubmit={handleSubmit(onSubmit)}
  //       className="flex flex-col gap-3 max-w-md mx-auto border p-4 rounded mt-20"
  //     >

  //       <input
  //         type="text"
  //         placeholder="Name"
  //         {...register("username", { required: true })}
  //         className="border p-2 rounded"
  //       />
  //       <input
  //         type="email"
  //         placeholder="Email"
  //         {...register("email", { required: true })}
  //         className="border p-2 rounded"
  //       />
  //       <input
  //         type="password"
  //         placeholder="Password"
  //         {...register("password", { required: true })}
  //         className="border p-2 rounded"
  //       />
  //       <button type="submit" className="bg-blue-500 text-white p-2 rounded">
  //         Register
  //       </button>
  //     </form>
  //     </>
    
  //   );
  // }


  // import React from "react";
  // import { useForm } from "react-hook-form";
  
  // const BASE_URL = "http://127.0.0.1:8001/api/";
  
  // export default function Register() {
  //   // инициализация useForm
  //   const {
  //     register,
  //     handleSubmit,
  //     reset,
  //     formState: { errors, isSubmitting },
  //     setError,
  //   } = useForm();
  
  //   // функция при отправке формы
  //   const onSubmit = async (data) => {
  //     try {
  //       const response = await fetch(`${BASE_URL}auth/users/`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(data),
  //       });
  
  //       if (response.ok) {
  //         alert("✅ Регистрация прошла успешно!");
  //         reset(); // очистка полей формы
  //       } else {
  //         const err = await response.json();
  
  //         // показываем ошибки от API прямо под полями
  //         if (err.username) {
  //           setError("username", { message: err.username[0] });
  //         }
  //         if (err.email) {
  //           setError("email", { message: err.email[0] });
  //         }
  //         if (err.password) {
  //           setError("password", { message: err.password[0] });
  //         }
  //       }
  //     } catch (error) {
  //       console.error(error);
  //       alert("Ошибка при регистрации");
  //     }
  //   };
  
  //   return (
  //     <>
  //       <div className="flex flex-col items-center justify-center text-center">
  //         <h1 className="text-white text-5xl uppercase sm:text-7xl mt-[150px]">
  //           Hello friend, register and leave your review
  //         </h1>
  //         <h3 className="text-lg text-zinc-400 mt-2 max-w-[300px]">
  //           I hope your review will be positive 😄✨
  //         </h3>
  //       </div>
  
  //       <form
  //         onSubmit={handleSubmit(onSubmit)}
  //         className="flex flex-col gap-4 max-w-md mx-auto border p-6 rounded mt-20 bg-zinc-900 text-white"
  //       >
  //         {/* USERNAME */}
  //         <div className="flex flex-col">
  //           <input
  //             type="text"
  //             placeholder="Name"
  //             {...register("username", {
  //               required: "Enter your username",
  //               minLength: {
  //                 value: 3,
  //                 message: "The name must contain at least 3 characters.",
  //               },
  //             })}
  //             className="border border-zinc-700 p-2 rounded bg-zinc-800"
  //           />
  //           {errors.username && (
  //             <p className="text-red-400 text-sm mt-1">
  //               {errors.username.message}
  //             </p>
  //           )}
  //         </div>
  
  //         {/* EMAIL */}
  //         <div className="flex flex-col">
  //           <input
  //             type="email"
  //             placeholder="Email"
  //             {...register("email", {
  //               required: "Enter email",
  //               pattern: {
  //                 value: /^[^@]+@[^@]+\.[^@]+$/,
  //                 message: "Incorrect email",
  //               },
  //             })}
  //             className="border border-zinc-700 p-2 rounded bg-zinc-800"
  //           />
  //           {errors.email && (
  //             <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
  //           )}
  //         </div>
  
  //         {/* PASSWORD */}
  //         <div className="flex flex-col">
  //           <input
  //             type="password"
  //             placeholder="Password"
  //             {...register("password", {
  //               // required: "Введите пароль",
  //               required: "Enter your password",
  //               minLength: {
  //                 value: 6,
  //                 message: "The password must contain at least 6 characters.",
  //               },
  //             })}
  //             className="border border-zinc-700 p-2 rounded bg-zinc-800"
  //           />
  //           {errors.password && (
  //             <p className="text-red-400 text-sm mt-1">
  //               {errors.password.message}
  //             </p>
  //           )}
  //         </div>
  
  //         <button
  //           type="submit"
  //           disabled={isSubmitting}
  //           className="bg-blue-500 hover:bg-blue-600 transition text-white p-2 rounded mt-4"
  //         >
  //           {isSubmitting ? "Registration..." : "Register"}
  //         </button>
  //       </form>
  //     </>
  //   );
  // }
  



  import React, { useState } from "react";
  import { useForm } from "react-hook-form";
  
  const BASE_URL = "https://jenyatarasenko.pythonanywhere.com/api/";
  
  export default function Register() {
    const [serverMessage, setServerMessage] = useState("");
    const [registeredUser, setRegisteredUser] = useState("");
  
    const {
      register,
      handleSubmit,
      reset,
      formState: { errors, isSubmitting },
      setError,
    } = useForm();
  
    const onSubmit = async (data) => {
      // очистим прошлые сообщения
      setServerMessage("");
      setRegisteredUser("");
  
      try {
        const response = await fetch(`${BASE_URL}auth/users/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
  
        // попробуем распарсить тело (если сервер ничего не вернул, resBody будет null)
        let resBody = null;
        try {
          resBody = await response.json();
        } catch (e) {
          // если ответ не JSON — оставим resBody = null
        }
        console.log("Регистрация response:", response.status, resBody);
  
        if (response.ok) {
          setServerMessage("✅ Registration was successful!");
          setRegisteredUser(data.username);
          reset();
          return;
        }
  
        // обработка ошибок в теле ответа (обычно объект: { username: [...], email: [...], password: [...] })
        if (resBody && typeof resBody === "object") {
          // username
          if (resBody.username) {
            const msg = String(resBody.username[0] ?? resBody.username).trim();
            setError("username", { type: "server", message: msg });
  
            const lower = msg.toLowerCase();
            if (lower.includes("уже существ") || lower.includes("already exists")) {
              setServerMessage(`⚠️ Пользователь "${data.username}" уже зарегистрирован.`);
              setRegisteredUser(data.username);
            }
          }
  
          // email
          if (resBody.email) {
            const msg = String(resBody.email[0] ?? resBody.email).trim();
            setError("email", { type: "server", message: msg });
  
            const lower = msg.toLowerCase();
            if (lower.includes("уже существ") || lower.includes("already exists")) {
              setServerMessage(`⚠️ Email "${data.email}" уже зарегистрирован.`);
            }
          }
  
          // password
          if (resBody.password) {
            const msg = String(resBody.password[0] ?? resBody.password).trim();
            setError("password", { type: "server", message: msg });
          }
  
          // если сервер вернул непонятную форму ошибки — покажем её
          if (!resBody.username && !resBody.email && !resBody.password) {
            setServerMessage("Ошибка регистрации: " + JSON.stringify(resBody));
          }
        } else {
          setServerMessage("Ошибка регистрации (неожиданный ответ от сервера).");
        }
      } catch (error) {
        console.error("Ошибка при fetch:", error);
        setServerMessage("Ошибка при регистрации. Проверьте соединение.");
      }
    };
  
    return (
      <>
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-white text-5xl uppercase sm:text-7xl mt-[150px]">
            Hello friend, register and leave your review
          </h1>
          <h3 className="text-lg text-zinc-400 mt-2 max-w-[300px]">
            I hope your review will be positive 😄✨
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
              placeholder="Name"
              {...register("username", {
                required: "Enter your username",
                minLength: { value: 3, message: "The name must contain at least 3 characters." },
              })}
              className="border border-zinc-700 p-2 rounded bg-zinc-800"
            />
            {errors.username && <p className="text-red-400 text-sm mt-1">{errors.username.message}</p>}
          </div>
  
          {/* EMAIL */}
          <div className="flex flex-col">
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "Enter email",
                pattern: { value: /^[^@]+@[^@]+\.[^@]+$/, message: "Incorrect email" },
              })}
              className="border border-zinc-700 p-2 rounded bg-zinc-800"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
          </div>
  
          {/* PASSWORD */}
          <div className="flex flex-col">
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Enter your password",
                minLength: { value: 6, message: "The password must contain at least 6 characters." },
              })}
              className="border border-zinc-700 p-2 rounded bg-zinc-800"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
          </div>
  
          <button type="submit" disabled={isSubmitting} className="bg-blue-500 hover:bg-blue-600 transition text-white p-2 rounded mt-4">
            {isSubmitting ? "Registration..." : "Register"}
          </button>
        </form>
  
        {/* сообщение от сервера */}
        {serverMessage && (
          <div className="text-center mt-6">
            <p className={`text-lg ${serverMessage.includes("✅") ? "text-green-400" : "text-yellow-400"}`}>{serverMessage}</p>
            
          </div>
        )}


        {/* блок работает после  удачной регистрации */}
        {registeredUser && serverMessage.includes("✅")&&(
          <div>
            <span className="text-white font-semibold">{registeredUser} 🎉🎉🎉</span>
            
          </div>
        )}
      </>
    );
  }
  