// import { useState } from "react";

// export default function ContactForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     question: ""
//   });

//   const [status, setStatus] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("http://127.0.0.1:8001/api/contact/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error("Ошибка при отправке");

//       setStatus("✅ Сообщение отправлено!");
//       setFormData({ name: "", email: "", question: "" });
//     } catch (error) {
//       setStatus("❌ Ошибка отправки");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-8 p-4 border rounded shadow">
//       <h2 className="text-xl font-bold mb-4">Свяжитесь с нами</h2>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//         <input
//           type="text"
//           name="name"
//           placeholder="Ваше имя"
//           value={formData.name}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Ваш email"
//           value={formData.email}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />
//         <textarea
//           name="question"
//           placeholder="Ваш вопрос"
//           value={formData.question}
//           onChange={handleChange}
//           className="border p-2 rounded h-32"
//           required
//         />
//         <button type="submit" className="bg-blue-500 text-white p-2 rounded">
//           Отправить
//         </button>
//       </form>
//       {status && <p className="mt-3">{status}</p>}
//     </div>
//   );
// }


import { useState } from "react";
import { sendContactMessage } from "../../utils/api"; // не забудь импортировать функцию
import logo from "../../assets/image/myLogo.svg";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    question: ""
  });

  const [status, setStatus] = useState(null);
  // логика для кнопки смена при отправки
  const [clicked, setClicked] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await sendContactMessage(formData);

      if (result) {
        setStatus("✅ Message sent!");
        setFormData({ name: "", email: "", question: "" });
      } else {
        setStatus("❌ oops, something's wrong");
      }
    } catch (error) {
      setStatus("❌ oops,wrong");
    }
  };

  // логика для смены цвета кнопки после отправки 
  const handleClick = () => {
    setClicked(true);

  };

  return (
    <>
    <div className="flex flex-col items-center justify-center gap-5">
        <h6 className="text-white text-5xl uppercase sm:text-8xl mt-20">Let's discuss<br />the project</h6>
        <p className="text-sm text-zinc-400 mt-2 max-w-[300px]">You can also contact us via social networks or by phone.</p>
    </div>
    
    <div className="max-w-md mx-auto mt-8 p-4 border rounded shadow">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <textarea
          name="question"
          placeholder="Your proposal"
          value={formData.question}
          onChange={handleChange}
          className="border p-2 rounded h-32"
          required
        />
        <button 
        type="submit" 
        onClick={handleClick}

           // className="bg-blue-500 text-white p-2 rounded">
        className={`p-2 rounded text-white transition-colors duration-300 ${
            clicked ? "bg-green-500" : "bg-blue-500"
        }`}
        >
            Send
        </button>
      </form>
      
    </div>
    {status && <div className="flex flex-col items-center justify-center mt-3 gap-3"><p className="mt-3 text-white">{status}</p><img src={logo} /></div>}
    </>
   
  );
}





