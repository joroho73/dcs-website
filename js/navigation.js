
export function initializeNavigation() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburgerMenu || !navMenu) return;

    const submenuItems = navMenu.querySelectorAll('.has-submenu');

    const desktopHover = window.matchMedia(
        '(min-width: 769px) and (hover: hover)'
    );

    // Open or close an individual submenu
    function setSubmenuState(item, isOpen) {
        const toggle = item.querySelector('.submenu-toggle');

        item.classList.toggle('open', isOpen);

        if (toggle) {
            toggle.setAttribute('aria-expanded', String(isOpen));
        }
    }

    // Close all submenus, optionally excluding one
    function closeSubmenus(except = null) {
        submenuItems.forEach(item => {
            if (item !== except) {
                setSubmenuState(item, false);
            }
        });
    }

    // Close the mobile navigation
    function closeMobileMenu() {
        hamburgerMenu.classList.remove('active');
        hamburgerMenu.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');

        closeSubmenus();
    }

    // Initialise hamburger menu
    hamburgerMenu.setAttribute('aria-expanded', 'false');

    hamburgerMenu.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('active');

        hamburgerMenu.classList.toggle('active', isOpen);
        hamburgerMenu.setAttribute('aria-expanded', String(isOpen));

        if (!isOpen) {
            closeSubmenus();
        }
    });

    // Initialise all submenus
    submenuItems.forEach(item => {
        const toggle = item.querySelector('.submenu-toggle');

        if (!toggle) return;

        // Open or close on click
        toggle.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');

            closeSubmenus(item);
            setSubmenuState(item, !isOpen);
        });

        // Keyboard users can discover the submenu without pointer hover.
        item.addEventListener('focusin', function (event) {
            if (event.target === toggle) return;
            closeSubmenus(item);
            setSubmenuState(item, true);
        });

        // Desktop hover behaviour
        item.addEventListener('mouseenter', function () {
            if (desktopHover.matches) {
                closeSubmenus(item);
                setSubmenuState(item, true);
            }
        });

        item.addEventListener('mouseleave', function () {
            if (
                desktopHover.matches &&
                !item.contains(document.activeElement)
            ) {
                setSubmenuState(item, false);
            }
        });

        // Close when keyboard focus leaves the submenu
        item.addEventListener('focusout', function (event) {
            if (!item.contains(event.relatedTarget)) {
                setSubmenuState(item, false);
            }
        });
    });

    // Close navigation when a link is selected
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close submenus when clicking outside navigation
    document.addEventListener('click', function (event) {
        if (
            !event.target.closest('#navigation') &&
            !event.target.closest('.hamburger-menu')
        ) {
            closeSubmenus();
        }
    });

    // Close menus using Escape
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;

        const openSubmenu = navMenu.querySelector('.has-submenu.open');

        if (openSubmenu) {
            setSubmenuState(openSubmenu, false);
            openSubmenu.querySelector('.submenu-toggle')?.focus();
        } else if (navMenu.classList.contains('active')) {
            closeMobileMenu();
            hamburgerMenu.focus();
        }
    });

    // Reset menus when switching between layouts
    window.matchMedia('(max-width: 768px)')
        .addEventListener('change', closeMobileMenu);
}


export function loadNavigation() {
    return fetch('/includes/navigation.html')
        .then(response => {
            if (!response.ok) throw new Error(`Could not load navigation: ${response.status}`);
            return response.text();
        })
        .then(data => {
            document.getElementById('navigation').innerHTML = data;
        });
}


export function setActiveNavigation() {
    const normalize = path => path.endsWith('/') ? `${path}index.html` : path;
    const currentPage = normalize(window.location.pathname);

    document.querySelectorAll('.nav-link').forEach(link => {
        const isActive = normalize(link.pathname) === currentPage;

        link.classList.toggle('active', isActive);
        link.removeAttribute('aria-current');

        if (isActive) {
            link.setAttribute('aria-current', 'page');

            // Highlight the parent when a submenu page is active
            const parentItem = link.closest('.has-submenu');

            if (parentItem) {
                const parentLink = parentItem.querySelector(
                    ':scope > .nav-link'
                );

                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    });

    // Supporting pages remain in the business section even without menu entries.
    if (currentPage.startsWith('/business-services/') &&
        !['/business-services/about.html', '/business-services/contact.html'].includes(currentPage)) {
        document.querySelector('.nav-menu > .has-submenu > a[href="/business-services/index.html"]')?.classList.add('active');
    }
    const aliases = {
        '/business-services/about.html': '/about.html',
        '/business-services/contact.html': '/contact.html'
    };
    if (aliases[currentPage]) {
        document.querySelector(`.nav-link[href="${aliases[currentPage]}"]`)?.classList.add('active');
    }
}


export function initializeStickyNavigation() {
    const header = document.getElementById('header');
    const navigation = document.getElementById('navigation');

    if (!header || !navigation) return;

    const navbar = navigation.querySelector('.navbar');
    if (!navbar) return;

    function handleScroll() {
        // Header height stays stable when the fixed-nav body padding changes.
        // Reading navigation.offsetTop after affixing would return zero.
        const navOffset = header.offsetHeight;
        if (window.scrollY >= navOffset) {
            navigation.classList.add('nav-fixed');
            document.body.classList.add('nav-is-fixed');
            document.body.style.setProperty('--navigation-height', `${navbar.offsetHeight}px`);
            navbar.classList.add('scrolled');
        } else {
            navigation.classList.remove('nav-fixed');
            document.body.classList.remove('nav-is-fixed');
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();
}
