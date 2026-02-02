document.getElementById("skinForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const imageFile = document.getElementById("image").files[0];

  const context = {
    high_sugar_diet: document.getElementById("highSugar").checked,
    hormonal_imbalance: document.getElementById("hormonal").checked,
    high_pollution: document.getElementById("pollution").checked
  };

  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("context", JSON.stringify(context));
  formData.append("history", JSON.stringify([]));

  document.getElementById("result").textContent = "Analyzing...";

  try {
    const response = await fetch(
      "https://derma-sense-backend.onrender.com/analyze",
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();
    document.getElementById("result").textContent =
      JSON.stringify(data, null, 2);

  } catch (error) {
    document.getElementById("result").textContent =
      "Error connecting to backend.";
  }
});
