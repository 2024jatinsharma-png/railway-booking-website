let trains = JSON.parse(localStorage.getItem("trains")) || [];
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let nextBookingID = parseInt(localStorage.getItem("nextBookingID")) || 1000;

document.getElementById("trainForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = {
    trainNo: document.getElementById("trainNo").value,
    trainName: document.getElementById("trainName").value,
    source: document.getElementById("source").value,
    destination: document.getElementById("destination").value,
    totalSeats: parseInt(document.getElementById("totalSeats").value),
    availableSeats: parseInt(document.getElementById("totalSeats").value),
    fare: parseFloat(document.getElementById("fare").value)
  };
  trains.push(t);
  saveData();
  renderTrains();
  e.target.reset();
});

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const trainNo = document.getElementById("trainNoBook").value;
  const seats = parseInt(document.getElementById("seatsBook").value);
  const name = document.getElementById("passengerName").value;

  const t = trains.find(tr => tr.trainNo === trainNo);
  if (!t) return alert("Train not found!");
  if (t.availableSeats < seats) return alert("Not enough seats available!");

  t.availableSeats -= seats;
  const booking = {
    bookingID: nextBookingID++,
    passengerName: name,
    trainNo,
    seatsBooked: seats,
    totalFare: t.fare * seats
  };
  bookings.push(booking);
  saveData();
  renderTrains();
  renderBookings();
  e.target.reset();
  alert(`Booking successful! ID: ${booking.bookingID}`);
});

document.getElementById("cancelForm").addEventListener("submit", e => {
  e.preventDefault();
  const id = parseInt(document.getElementById("bookingIdCancel").value);
  const index = bookings.findIndex(b => b.bookingID === id);
  if (index === -1) return alert("Booking not found!");

  const b = bookings[index];
  const t = trains.find(tr => tr.trainNo === b.trainNo);
  if (t) t.availableSeats += b.seatsBooked;

  bookings.splice(index, 1);
  saveData();
  renderTrains();
  renderBookings();
  alert("Booking cancelled!");
  e.target.reset();
});

function renderTrains() {
  const tbody = document.querySelector("#trainTable tbody");
  tbody.innerHTML = "";
  trains.forEach(t => {
    const row = `<tr>
      <td>${t.trainNo}</td>
      <td>${t.trainName}</td>
      <td>${t.source}</td>
      <td>${t.destination}</td>
      <td>${t.availableSeats}</td>
      <td>${t.fare}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

function renderBookings() {
  const tbody = document.querySelector("#bookingTable tbody");
  tbody.innerHTML = "";
  bookings.forEach(b => {
    const row = `<tr>
      <td>${b.bookingID}</td>
      <td>${b.passengerName}</td>
      <td>${b.trainNo}</td>
      <td>${b.seatsBooked}</td>
      <td>${b.totalFare}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

function saveData() {
  localStorage.setItem("trains", JSON.stringify(trains));
  localStorage.setItem("bookings", JSON.stringify(bookings));
  localStorage.setItem("nextBookingID", nextBookingID);
}

renderTrains();
renderBookings();
