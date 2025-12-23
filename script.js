document.addEventListener('DOMContentLoaded', () => {
  const seats = document.querySelectorAll('.seat');
  const shareBox = document.getElementById('shareBox');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  let selectedSeat = null;

  seats.forEach(seat => {
    seat.addEventListener('click', () => {
      // Remove previous selection if any
      if (selectedSeat && selectedSeat !== seat) {
        selectedSeat.classList.remove('selected');
      }

      // Toggle current seat selection
      if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        selectedSeat = null;
        shareBox.style.display = 'none';
      } else {
        seat.classList.add('selected');
        selectedSeat = seat;
        shareBox.style.display = 'block';

        // Get seat info
        const row = seat.parentElement.querySelector('.row-label').innerText;
        const seatNumber = seat.innerText;
        const seatId = `${row}${seatNumber}`;

        // Generate link
        const link = `${window.location.origin}${window.location.pathname}?seat=${seatId}`;
        const message = `Book your seat next to me! 🎟️\n${link}`;

        // Set up copy button
        copyLinkBtn.onclick = () => {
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


