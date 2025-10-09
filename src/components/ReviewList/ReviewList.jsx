import React, { useEffect, useState } from "react";
import Hard from '../../assets/image/hard.svg';
import Person from '../../assets/image/person.svg';
import './style.css';
import Review from "../Review/Review";

const BASE_URL = "https://jenyatarasenko.pythonanywhere.com/api/review-list/";

export default function ReviewList() {
    // токен который берем после регистрации сохнаняем в 
    // нужно сохранить форму для формы
    //   const data = await response.json();
    //   setToken(data.auth_token);
    //   localStorage.setItem('authToken', data.auth_token);
    const [token, setToken] = useState(localStorage.getItem("authToken") || null);

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const response = await fetch(BASE_URL);
        if (!response.ok) throw new Error("Ошибка при загрузке отзывов");
        const data = await response.json();
        setReviews(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  const addReview = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
  };

  if (loading) return <p className="text-center mt-5 text-white">Loading reviews...</p>;

  return (
    <>
        <div className="flex flex-wrap justify-center gap-6 mt-20">
            {reviews.length === 0 ? (<p className="text-center text-white">There are no reviews yet.</p>
                ):(reviews.map((review) => (
                <div key={review.id} className="flex flex-col w-[300px] h-[200px] border-white border-2">
                    <img src={Person} className='w-[70px] p-2' loading="lazy" />                
                    <h5 className="text-zinc-400 text-lg text-left mt-1 pl-2 w-[300px]">{review.title}</h5>
                    <h6 className="text-zinc-600 text-sm text-left mt-5 pl-2 w-[250px] clamp">{review.message}</h6>
                </div>

            )))}
        </div>
        {/* форма должна приниматьтокен для авторизованых пользователей */}
        <div className="mt-20">
            <Review token={token} onAddReview={addReview}/>
        </div>
    </>
  );
}
