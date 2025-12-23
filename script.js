document.addEventListener('DOMContentLoaded', () => {
  const seats = document.querySelectorAll('.seat');
  const shareBox = document.getElementById('shareBox');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  let selectedSeat = null;

  // Function to generate message with seat info
  function generateMessage(seatId) {
    const link = `${window.location.origin}${window.location.pathname}?seat=${seatId}`;
    return `I booked seat ${seatId}! 🎟️ Book your seat next to me: ${link}`;
  }

  // Handle seat clicks
  seats.forEach(seat => {
    seat.addEventListener('click', () => {
      if (selectedSeat && selectedSeat !== seat) {
        selectedSeat.classList.remove('selected');
      }

      if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        selectedSeat = null;
        shareBox.style.display = 'none';
      } else {
        seat.classList.add('selected');
        selectedSeat = seat;
        shareBox.style.display = 'block';

        const row = seat.parentElement.querySelector('.row-label').innerText;
        const seatNumber = seat.innerText;
        const seatId = `${row}${seatNumber}`;

        copyLinkBtn.onclick = () => {
          const message = generateMessage(seatId);
          navigator.clipboard.writeText(message)
            .then(() => {
              copyLinkBtn.innerText = '✅ Link Copied!';
              setTimeout(() => {
                copyLinkBtn.innerText = '📩 Copy “Book your seat next to me!”';
              }, 2000);
            })
            .catch(err => console.error('Failed to copy: ', err));
        };
      }
    });
  });

  // Highlight seat if URL has ?seat= parameter
  const urlParams = new URLSearchParams(window.location.search);
  const preSelectedSeat = urlParams.get('seat');
  if (preSelectedSeat) {
    seats.forEach(seat => {
      const row = seat.parentElement.querySelector('.row-label').innerText;
      const seatNumber = seat.innerText;
      if (`${row}${seatNumber}` === preSelectedSeat) {
        seat.classList.add('selected');
        selectedSeat = seat;
        shareBox.style.display = 'block';
      }
    });
  }
});
