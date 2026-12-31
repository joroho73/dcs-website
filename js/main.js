import { initializeAnalytics } from '/js/analytics.js';
import { loadHeader } from '/js/header.js';
import {
    loadNavigation,
    initializeNavigation,
    setActiveNavigation,
    initializeStickyNavigation
} from '/js/navigation.js';
import { loadFooter } from '/js/footer.js';
import { initializeCarousel } from '/js/carousel.js';
import { initializeAppointments } from '/js/appointments.js';

document.addEventListener('DOMContentLoaded', async () => {

    const path = window.location.pathname;
    const business = path.startsWith('/business-services/') ||
        path === '/ai-automation.html' || path === '/websites/index.html' || path === '/websites/';

    await Promise.all([
        loadHeader(business),
        loadNavigation(),
        loadFooter(business)
    ]);

    initializeNavigation();
    setActiveNavigation();
    initializeStickyNavigation();
    initializeCarousel();
    initializeAppointments();
    initializeAnalytics();
});
