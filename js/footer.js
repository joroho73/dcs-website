export function loadFooter(business = false) {
    const footer = document.getElementById('footer');

    if (!footer) {
        console.error('Footer container not found');
        return;
    }

    return fetch(business ? '/includes/business-footer.html' : '/includes/footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Could not load footer: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            footer.innerHTML = data;
        })
        .catch(error => {
            console.error('Footer loading failed:', error);
        });
}