function addPlan() {
    const place = document.getElementById("place").value;
    const date = document.getElementById("date").value;
    const activity = document.getElementById("activity").value;

    if (!place || !date || !activity) {
        alert("Please fill all fields");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${date} | ${place} – ${activity}`;

    document.getElementById("itinerary").appendChild(li);

    place.value = "";
    date.value = "";
    activity.value = "";
}