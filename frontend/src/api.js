// for custom backend url
const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

//just for testing purpose to test api integration predictions are totally random
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

function fakePrediction() {
  console.log('OK!!');
}

export async function prediction(blob) {
  if (USE_MOCK) return fakePrediction();

  const form = new FormData();
  form.append('file', blob, blob.name || 'digit.png');

  let response;
  try {
    response = await fetch(`${API_BASE}/predict`, {
      method: 'POST',
      body: form,
    });
  } catch {
    throw new Error("can't connect to the server");
  }

  const data = await response.json();
  console.log(data);
}
