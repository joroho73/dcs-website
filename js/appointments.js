export function initializeAppointments() {
    // These pages are waiting for a separate event, or deliberately have no CTA.
    if (document.body.hasAttribute('data-no-appointment-booking')) {
        document.querySelectorAll('.track-booking').forEach(link => link.remove());
        return;
    }

    let dialog;
    let frame;
    let sourceLink;
    document.querySelectorAll('.track-booking').forEach(link => {
        link.addEventListener('click', event => {
            // Keep modified clicks and browsers without native dialogs working.
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            if (!dialog) {
                dialog = document.createElement('dialog');
                if (typeof dialog.showModal !== 'function') return;
                dialog.className = 'appointment-dialog';
                dialog.setAttribute('aria-label', 'Book an appointment');
                dialog.innerHTML = `
                    <div class="appointment-dialog-heading">
                        <h2>Book an appointment</h2>
                        <button type="button" autofocus aria-label="Close appointment booking">Close ×</button>
                    </div>
                    <p class="appointment-fallback">Prefer a separate tab? <a target="_blank" rel="noopener noreferrer">Open the booking calendar</a></p>
                    <iframe title="DCS appointment calendar" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
                document.body.appendChild(dialog);
                frame = dialog.querySelector('iframe');
                dialog.querySelector('button').addEventListener('click', () => dialog.close());
                dialog.addEventListener('click', e => {
                    if (e.target !== dialog) return;
                    const bounds = dialog.getBoundingClientRect();
                    if (e.clientX < bounds.left || e.clientX > bounds.right ||
                        e.clientY < bounds.top || e.clientY > bounds.bottom) dialog.close();
                });
                dialog.addEventListener('close', () => {
                    frame.removeAttribute('src');
                    sourceLink?.focus();
                });
            }
            if (!frame) return;
            event.preventDefault();
            sourceLink = link;
            frame.src = link.href;
            dialog.querySelector('.appointment-fallback a').href = link.href;
            dialog.showModal();
        });
    });
}
