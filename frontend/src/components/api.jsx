const BACKEND_URL = "http://127.0.0.1:5000"; // your backend URL

export async function uploadFileAPI(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BACKEND_URL}/ingest/file`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("File upload failed");
  return await res.json();
}

export async function queryAPI(query) {
  const res = await fetch(`${BACKEND_URL}/query`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  if (!res.ok) throw new Error("Query failed");
  return await res.json();
}
