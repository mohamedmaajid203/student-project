let bookingList = document.getElementById("bookingList");
let bookingForm = document.getElementById("bookingForm");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

function renderBookings() {
    bookingList.innerHTML = "";
    bookings.forEach((booking, index) => {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.innerHTML = `
            <span>${booking.guestName} | ${booking.roomType} | ${booking.guestCount} guests | ${booking.checkIn} to ${booking.checkOut}</span>
            <div>
                <button class="btn btn-sm btn-warning" onclick="editBooking(${index})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteBooking(${index})">Delete</button>
            </div>
        `;
        bookingList.appendChild(li);
    });
}

function saveBookings() {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

bookingForm.addEventListener("submit", function(e){
    e.preventDefault();
    let guestName = document.getElementById("guestName").value;
    let roomType = document.getElementById("roomType").value;
    let guestCount = document.getElementById("guestCount").value;
    let checkIn = document.getElementById("checkIn").value;
    let checkOut = document.getElementById("checkOut").value;

    if(checkOut < checkIn){
        alert("Check-out date must be after check-in date!");
        return;
    }

    bookings.push({guestName, roomType, guestCount, checkIn, checkOut});
    saveBookings();
    renderBookings();
    bookingForm.reset();
});

function editBooking(index){
    let booking = bookings[index];
    document.getElementById("guestName").value = booking.guestName;
    document.getElementById("roomType").value = booking.roomType;
    document.getElementById("guestCount").value = booking.guestCount;
    document.getElementById("checkIn").value = booking.checkIn;
    document.getElementById("checkOut").value = booking.checkOut;

    bookings.splice(index, 1);
    saveBookings();
    renderBookings();
}

function deleteBooking(index){
    if(confirm("Are you sure you want to delete this booking?")){
        bookings.splice(index, 1);
        saveBookings();
        renderBookings();
    }
}

// Initial render
renderBookings();