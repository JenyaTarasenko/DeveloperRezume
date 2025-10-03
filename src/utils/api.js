const BASE_URL = import.meta.env.VITE_API_URL;

console.log("BASE_URL:", import.meta.env.VITE_API_URL);


export async function fetchProjects() {
    try {
      const response = await fetch(`${BASE_URL}projects/`);
      if (!response.ok) throw new Error('Ошибка загрузки');
      return await response.json();
    } catch (error) {
      console.error('Ошибка при запросе:', error);
      return [];
    }
}

export async function fetchProjectBySlug(slug) {
  try {
    const response = await fetch(`${BASE_URL}projects/${slug}/`);
    if (!response.ok) throw new Error('Ошибка загрузки проекта');
    return await response.json();
  } catch (error) {
    console.error('Ошибка при запросе:', error);
    return null;
  }
}

export async function sendContactMessage(data) {
  try {
    const response = await fetch(`${BASE_URL}contact/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data), // { name, email, question }
    });

    if (!response.ok) throw new Error("Ошибка отправки сообщения");
    return await response.json();
  } catch (error) {
    console.error("Ошибка при запросе:", error);
    return null;
  }
}

