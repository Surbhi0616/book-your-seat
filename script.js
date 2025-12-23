document.addEventListener('DOMContentLoaded', () => {
  const seats = document.querySelectorAll('.seat');
  const shareBox = document.getElementById('shareBox');
  const copyLinkBtn = document.getElementById('copyLinkBtn');

  let selectedSeat = null;

  seats.forEach(seat => {
    seat.addEventListener('click', () => {

      // Remove previous selection
      if (selectedSeat) {
        selectedSeat.classList.remove('selected');
      }

      seat.classList.add('selected');
      selectedSeat = seat;

      // Get seat info
      const row = seat.parentElement.querySelector('.row-label').innerText;
      const seatNumber = seat.innerText;
      const seatId = row + seatNumber;

      // Show the copy button
      shareBox.style.display = 'block';

      // Generate friendly message with link
      const link = `${window.location.origin}${window.location.pathname}?seat=${seatId}`;
      const message = `Book your seat next to me! 🎟️\n${link}`;

      copyLinkBtn.onclick = () => {
        navigator.clipboard.writeText(message)
          .then(() => {
            copyLinkBtn.innerText = '✅ Link Copied!';
            setTimeout(() => {
              copyLinkBtn.innerText = '📩 Copy “Book your seat next to me!”';
            }, 2000);
          });
      };
    });
  });
});


