// src/services/sendNotification.js
export async function sendPushNotification(expoToken, title = "Notificação", body = "") {
  if (!expoToken) throw new Error("Token inválido");

  const message = {
    to: expoToken,
    sound: "default",
    title,
    body,
    data: { origin: "app" },
  };

  const res = await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
  });

  const text = await res.text();
  console.log("Resposta Expo Push:", res.status, text);
  return { status: res.status, text };
}
