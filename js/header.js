
export function loadHeader(business = false) {
    return fetch(business ? '/includes/business-header.html' : '/includes/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header').innerHTML = data;
        });
}