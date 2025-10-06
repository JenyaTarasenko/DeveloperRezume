// import React, { useState, useEffect } from "react";
// import Review from "../../components/Review/Review";

// export default function FormReview() {
//   const [userToken, setUserToken] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("authToken");
//     if (token) setUserToken(token.trim()); // убираем лишние пробелы
//   }, []);
//     // Если токена нет, показываем сообщение
//   if (!userToken) {
//     return (
//         <div>
//           <h1>Отзывы</h1>
//           <p className="text-center text-red-500 mt-4">
//             Вы должны войти в систему, чтобы оставить отзыв.
//           </p>
//         </div>
//       );
//     }

// // Если токена нет, показываем сообщение
//   return (
//     <div>
//       <h1>Отзывы</h1>
//       <Review token={userToken} />
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import Review from "../../components/Review/Review";

export default function FormReview() {
  const [userToken, setUserToken] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) setUserToken(token.trim()); // убираем лишние пробелы
  }, []);

  // Если токена нет, показываем сообщение
  if (!userToken) {
    return (
      <div>
        <h1>Отзывы</h1>
        <p className="text-center  mt-4 text-white">
          Вы должны войти в систему, чтобы оставить отзыв.
        </p>
      </div>
    );
  }

  // Если токен есть, показываем форму
  return (
    <div>
      <h1 className="text-white">Отзывы</h1>
      <Review token={userToken} />
    </div>
  );
}

