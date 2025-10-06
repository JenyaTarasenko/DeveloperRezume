import React, { useEffect, useState } from "react";

const BASE_URL = "http://127.0.0.1:8001/api/review-list/";

export default function ReviewList() {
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

  if (loading) return <p className="text-center mt-5 text-white">Загрузка отзывов...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-4">
      <h2 className="text-center text-2xl font-semibold mb-4 text-white">Отзывы пользователей</h2>
      {reviews.length === 0 ? (
        <p className="text-center text-white">Отзывов пока нет.</p>
      ) : (
        reviews.map((review) => (
          <div
            key={review.id}
            className="border border-gray-300 rounded-lg p-4 shadow-md bg-white/5"
          >
            <h3 className="text-lg font-semibold">{review.title}</h3>
            <p className="text-gray-300 mt-1">{review.message}</p>
            <div className="text-sm text-gray-400 mt-2">
              Автор: {review.user || "Аноним"} • {new Date(review.created_at).toLocaleString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
