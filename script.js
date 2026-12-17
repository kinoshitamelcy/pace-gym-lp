const dialog = document.querySelector('#booking-dialog');
const bookingForm = document.querySelector('#booking-form');
const confirmation = document.querySelector('#booking-confirmation');
const summary = document.querySelector('#booking-summary');
let bookingTrigger;

document.querySelectorAll('[data-booking]').forEach((button) => {
  button.addEventListener('click', () => {
    bookingTrigger = button;
    bookingForm.reset();
    bookingForm.hidden = false;
    confirmation.hidden = true;
    dialog.showModal();
  });
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const slot = new FormData(bookingForm).get('slot');
  summary.textContent = `選択した時間帯　${slot}`;
  bookingForm.hidden = true;
  confirmation.hidden = false;
  summary.focus();
});

dialog.addEventListener('close', () => bookingTrigger?.focus());
