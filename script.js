/* =========================================
   WANDERLY TRAVEL & TOURS
   PART 1 - PART 4
   ROUTER + REST COUNTRIES API
========================================= */


/* =========================================
   GLOBAL STATE
========================================= */

let destinations = [];

let activeRegion = "all";

let searchTerm = "";


/* =========================================
   FALLBACK DESTINATION DATA
   Used when the API is unavailable
========================================= */

const fallbackDestinations = [

    {
        name: "Nepal",
        region: "Asia",
        capital: "Kathmandu",
        flag: "https://flagcdn.com/w320/np.png"
    },

    {
        name: "Japan",
        region: "Asia",
        capital: "Tokyo",
        flag: "https://flagcdn.com/w320/jp.png"
    },

    {
        name: "France",
        region: "Europe",
        capital: "Paris",
        flag: "https://flagcdn.com/w320/fr.png"
    },

    {
        name: "Italy",
        region: "Europe",
        capital: "Rome",
        flag: "https://flagcdn.com/w320/it.png"
    },

    {
        name: "Canada",
        region: "Americas",
        capital: "Ottawa",
        flag: "https://flagcdn.com/w320/ca.png"
    },

    {
        name: "Australia",
        region: "Oceania",
        capital: "Canberra",
        flag: "https://flagcdn.com/w320/au.png"
    }

];


/* =========================================
   WAIT FOR HTML TO LOAD
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* =====================================
           ROUTER ELEMENTS
        ===================================== */

        const pages =
            document.querySelectorAll(
                ".page"
            );


        const navLinks =
            document.querySelectorAll(
                ".nav-link"
            );


        /* =====================================
           SHOW CURRENT PAGE
        ===================================== */

        function showPage() {

            /*
                Get the route from URL hash.

                Example:

                #home
                #destinations
                #about
                #contact
            */

            let route =
                window.location.hash.replace(
                    "#",
                    ""
                );


            /* =================================
               DEFAULT ROUTE
            ================================= */

            if (!route) {

                route = "home";

            }


            /* =================================
               FIND PAGE
            ================================= */

            const targetPage =
                document.getElementById(
                    route
                );


            /* =================================
               HANDLE INVALID ROUTE
            ================================= */

            if (!targetPage) {

                window.location.hash =
                    "#home";

                return;

            }


            /* =================================
               HIDE ALL PAGES
            ================================= */

            pages.forEach(
                (page) => {

                    page.classList.remove(
                        "active"
                    );

                }
            );


            /* =================================
               SHOW CURRENT PAGE
            ================================= */

            targetPage.classList.add(
                "active"
            );


            /* =================================
               UPDATE ACTIVE NAVIGATION
            ================================= */

            navLinks.forEach(
                (link) => {

                    const linkRoute =
                        link
                            .getAttribute(
                                "href"
                            )
                            .replace(
                                "#",
                                ""
                            );


                    link.classList.toggle(
                        "active",
                        linkRoute === route
                    );

                }
            );


            /* =================================
               CLOSE MOBILE NAVBAR
            ================================= */

            const navbar =
                document.querySelector(
                    "#mainNavbar"
                );


            if (
                navbar &&
                navbar.classList.contains(
                    "show"
                )
            ) {

                const bootstrapCollapse =
                    bootstrap.Collapse
                        .getInstance(
                            navbar
                        );


                if (
                    bootstrapCollapse
                ) {

                    bootstrapCollapse.hide();

                }

            }


            /* =================================
               SCROLL TO TOP
            ================================= */

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }


        /* =====================================
           RENDER DESTINATION CARDS
        ===================================== */

        function renderDestinations(
            destinationList
        ) {

            const destinationGrid =
                document.querySelector(
                    "#destinationGrid"
                );


            /* =================================
               CHECK IF GRID EXISTS
            ================================= */

            if (
                !destinationGrid
            ) {

                return;

            }


            /* =================================
               EMPTY SEARCH RESULT
            ================================= */

            if (
                destinationList.length === 0
            ) {

                destinationGrid.innerHTML = `

                    <div class="empty-state">

                        <i class="bi bi-search"></i>

                        <h3>
                            No destinations found
                        </h3>

                        <p>
                            Try searching for another
                            country or choose a different region.
                        </p>

                    </div>

                `;

                return;

            }


            /* =================================
               MAP DATA INTO HTML
            ================================= */

            destinationGrid.innerHTML =

                destinationList

                    .map(
                        (destination) => `

                        <article
                            class="destination-card"
                        >

                            <!-- DESTINATION IMAGE -->

                            <div
                                class="destination-image"
                            >

                                <img
                                    src="${destination.flag}"
                                    alt="${destination.name} flag"
                                    loading="lazy"
                                >

                            </div>


                            <!-- CARD OVERLAY -->

                            <div
                                class="destination-overlay"
                            ></div>


                            <!-- CARD CONTENT -->

                            <div
                                class="destination-content"
                            >

                                <!-- REGION -->

                                <div
                                    class="destination-region"
                                >

                                    <i
                                        class="bi bi-compass"
                                    ></i>

                                    ${destination.region}

                                </div>


                                <!-- COUNTRY NAME -->

                                <h3>
                                    ${destination.name}
                                </h3>


                                <!-- DESCRIPTION -->

                                <p>

                                    Discover the beauty,
                                    culture, and unique
                                    experiences of
                                    ${destination.name}.

                                </p>


                                <!-- CARD FOOTER -->

                                <div
                                    class="destination-footer"
                                >

                                    <!-- CAPITAL -->

                                    <div
                                        class="destination-country"
                                    >

                                        <i
                                            class="bi bi-geo-alt"
                                        ></i>

                                        ${destination.capital}

                                    </div>


                                    <!-- PLAN TRIP LINK -->

                                    <a
                                        href="#contact"
                                        class="destination-link"
                                        aria-label="Plan a trip to ${destination.name}"
                                    >

                                        <i
                                            class="bi bi-arrow-up-right"
                                        ></i>

                                    </a>

                                </div>

                            </div>

                        </article>

                    `
                    )

                    .join("");

        }


        /* =====================================
           FILTER DESTINATIONS
        ===================================== */

        function filterDestinations() {


            /*
                FILTER REAL API DATA

                This uses .filter()

                The destination must match:

                1. Selected region

                AND

                2. Search term
            */

            const filteredDestinations =

                destinations.filter(
                    (destination) => {


                        /* =====================
                           REGION FILTER
                        ===================== */

                        const matchesRegion =

                            activeRegion ===
                            "all"

                            ||

                            destination.region ===
                            activeRegion;


                        /* =====================
                           SEARCH FILTER
                        ===================== */

                        const matchesSearch =

                            destination.name
                                .toLowerCase()
                                .includes(
                                    searchTerm
                                )

                            ||

                            destination.capital
                                .toLowerCase()
                                .includes(
                                    searchTerm
                                );


                        /* =====================
                           BOTH MUST MATCH
                        ===================== */

                        return (
                            matchesRegion
                            &&
                            matchesSearch
                        );

                    }
                );


            /* =================================
               RENDER FILTERED DESTINATIONS
            ================================= */

            renderDestinations(
                filteredDestinations
            );

        }


        /* =====================================
           RENDER FALLBACK DESTINATIONS
        ===================================== */

        function renderFallbackDestinations() {

            const destinationGrid =
                document.querySelector(
                    "#destinationGrid"
                );


            if (
                !destinationGrid
            ) {

                return;

            }


            /* =================================
               FALLBACK MESSAGE + CARDS
            ================================= */

            destinationGrid.innerHTML = `

                <div class="api-fallback-note">

                    <i class="bi bi-wifi-off"></i>

                    <span>

                        We couldn't connect to our live
                        destination service. Showing our
                        featured destinations instead.

                    </span>

                </div>

            `;


            /* =================================
               CREATE FALLBACK CARD CONTAINER
            ================================= */

            const fallbackGrid =
                document.createElement(
                    "div"
                );


            fallbackGrid.className =
                "destination-grid";


            /* =================================
               MAP FALLBACK DATA
            ================================= */

            fallbackGrid.innerHTML =

                destinations

                    .map(
                        (destination) => `

                        <article
                            class="destination-card"
                        >

                            <div
                                class="destination-image"
                            >

                                <img
                                    src="${destination.flag}"
                                    alt="${destination.name} flag"
                                    loading="lazy"
                                >

                            </div>


                            <div
                                class="destination-overlay"
                            ></div>


                            <div
                                class="destination-content"
                            >

                                <div
                                    class="destination-region"
                                >

                                    <i
                                        class="bi bi-compass"
                                    ></i>

                                    ${destination.region}

                                </div>


                                <h3>
                                    ${destination.name}
                                </h3>


                                <p>

                                    Discover the beauty,
                                    culture, and unique
                                    experiences of
                                    ${destination.name}.

                                </p>


                                <div
                                    class="destination-footer"
                                >

                                    <div
                                        class="destination-country"
                                    >

                                        <i
                                            class="bi bi-geo-alt"
                                        ></i>

                                        ${destination.capital}

                                    </div>


                                    <a
                                        href="#contact"
                                        class="destination-link"
                                        aria-label="Plan a trip to ${destination.name}"
                                    >

                                        <i
                                            class="bi bi-arrow-up-right"
                                        ></i>

                                    </a>

                                </div>

                            </div>

                        </article>

                    `
                    )

                    .join("");


            /* =================================
               ADD FALLBACK CARDS TO PAGE
            ================================= */

            destinationGrid.appendChild(
                fallbackGrid
            );

        }


        /* =====================================
           LOAD DESTINATIONS FROM API
        ===================================== */

        async function loadDestinations() {

            const destinationGrid =
                document.querySelector(
                    "#destinationGrid"
                );


            /* =================================
               CHECK GRID
            ================================= */

            if (
                !destinationGrid
            ) {

                return;

            }


            /* =================================
               SHOW LOADING STATE
            ================================= */

            destinationGrid.innerHTML = `

                <div
                    class="api-status api-loading"
                >

                    <div
                        class="spinner-border"
                        role="status"
                        aria-label="Loading destinations"
                    ></div>

                    <p>
                        Discovering destinations around the world...
                    </p>

                </div>

            `;


            /* =================================
               TRY API REQUEST
            ================================= */

            try {


                /* =============================
                   FETCH LIVE API
                ============================= */

                const response =
    await fetch(
        "https://restcountries.com/v5.0/all?fields=name,region,capital,flags"
    );


                /* =============================
                   CHECK RESPONSE
                ============================= */

                if (
                    !response.ok
                ) {

                    throw new Error(
                        `API request failed: ${response.status}`
                    );

                }


                /* =============================
                   CONVERT RESPONSE TO JSON
                ============================= */

                const data =
                    await response.json();


                /* =============================
                   FILTER INVALID API DATA
                ============================= */

                const validCountries =

                    data.filter(
                        (country) => {

                            return (

                                country.name

                                &&

                                country.name.common

                                &&

                                country.region

                            );

                        }
                    );


                /* =============================
                   TRANSFORM API DATA
                ============================= */

                destinations =

                    validCountries

                        .map(
                            (country) => {

                                return {

                                    name:
                                        country
                                            .name
                                            .common,

                                    region:
                                        country
                                            .region,

                                    capital:
                                        country
                                            .capital
                                            ?. [0]
                                        ||
                                        "Explore",

                                    flag:
                                        country
                                            .flags
                                            ?.png
                                        ||
                                        ""

                                };

                            }
                        );


                /* =============================
                   SORT COUNTRIES ALPHABETICALLY
                ============================= */

                destinations.sort(
                    (a, b) =>

                        a.name.localeCompare(
                            b.name
                        )
                );


                /* =============================
                   RENDER API DATA
                ============================= */

                filterDestinations();


            } catch (
                error
            ) {


                /* =============================
                   LOG ERROR
                ============================= */

                console.error(
                    "Destination API Error:",
                    error
                );


                /* =============================
                   USE FALLBACK DATA
                ============================= */

                destinations =
                    fallbackDestinations;


                /* =============================
                   SHOW VISIBLE ERROR STATE
                ============================= */

                destinationGrid.innerHTML = `

                    <div
                        class="api-status api-error"
                    >

                        <div
                            class="api-error-icon"
                        >

                            <i
                                class="bi bi-wifi-off"
                            ></i>

                        </div>


                        <h3>
                            Destination service unavailable
                        </h3>


                        <p>

                            We couldn't connect to the live
                            destination service right now.
                            We've loaded our featured
                            destinations instead.

                        </p>


                        <button
                            class="api-retry-btn"
                            type="button"
                        >

                            <i
                                class="bi bi-arrow-clockwise"
                            ></i>

                            Try Again

                        </button>

                    </div>

                `;


                /* =============================
                   SHOW FALLBACK AFTER ERROR
                ============================= */

                setTimeout(
                    () => {

                        renderFallbackDestinations();

                    },
                    1000
                );

            }

        }


        /* =====================================
           SEARCH INPUT
        ===================================== */

        const searchInput =
            document.querySelector(
                "#destinationSearch"
            );


        if (
            searchInput
        ) {

            searchInput.addEventListener(
                "input",
                () => {


                    /* =========================
                       GET SEARCH VALUE
                    ========================= */

                    searchTerm =

                        searchInput
                            .value
                            .toLowerCase()
                            .trim();


                    /* =========================
                       FILTER DESTINATIONS
                    ========================= */

                    filterDestinations();

                }
            );

        }


        /* =====================================
           REGION FILTER BUTTONS
        ===================================== */

        const filterButtons =
            document.querySelectorAll(
                ".filter-btn"
            );


        filterButtons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {


                        /* =====================
                           REMOVE ACTIVE STATE
                        ===================== */

                        filterButtons.forEach(
                            (btn) => {

                                btn.classList.remove(
                                    "active"
                                );

                            }
                        );


                        /* =====================
                           ACTIVE BUTTON
                        ===================== */

                        button.classList.add(
                            "active"
                        );


                        /* =====================
                           GET SELECTED REGION
                        ===================== */

                        activeRegion =
                            button.dataset.region;


                        /* =====================
                           FILTER RESULTS
                        ===================== */

                        filterDestinations();

                    }
                );

            }
        );


        /* =====================================
           RETRY API REQUEST
        ===================================== */

        document.addEventListener(
            "click",
            (event) => {


                const retryButton =
                    event.target.closest(
                        ".api-retry-btn"
                    );


                if (
                    retryButton
                ) {

                    loadDestinations();

                }
/* =========================================
   PART 6
   FINAL JAVASCRIPT POLISH
========================================= */


/* =========================================
   BACK TO TOP BUTTON
========================================= */

const backToTop =
    document.querySelector(
        "#backToTop"
    );


if (
    backToTop
) {

    /* =============================
       SHOW / HIDE BUTTON
    ============================= */

    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY > 500
            ) {

                backToTop.classList.add(
                    "show"
                );

            } else {

                backToTop.classList.remove(
                    "show"
                );

            }

        }
    );


    /* =============================
       SCROLL TO TOP
    ============================= */

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================
   CURRENT YEAR
========================================= */

const currentYear =
    document.querySelector(
        "#currentYear"
    );


if (
    currentYear
) {

    currentYear.textContent =
        new Date().getFullYear();

}
            }
        );


        /* =====================================
           ROUTER EVENTS
        ===================================== */

        window.addEventListener(
            "hashchange",
            showPage
        );


        /* =====================================
           INITIALIZE ROUTER
        ===================================== */

        showPage();

/* =====================================
   TRIP PLANNER FORM
===================================== */

const tripPlannerForm =
    document.querySelector(
        "#tripPlannerForm"
    );


const formSuccess =
    document.querySelector(
        "#formSuccess"
    );


/* =====================================
   FORM VALIDATION
===================================== */

if (
    tripPlannerForm
) {

    tripPlannerForm.addEventListener(
        "submit",
        (event) => {

            /* =============================
               STOP PAGE RELOAD
            ============================= */

            event.preventDefault();


            /* =============================
               GET FORM FIELDS
            ============================= */

            const fullName =
                document.querySelector(
                    "#fullName"
                );


            const email =
                document.querySelector(
                    "#email"
                );


            const tripDestination =
                document.querySelector(
                    "#tripDestination"
                );


            const travellers =
                document.querySelector(
                    "#travellers"
                );


            const startDate =
                document.querySelector(
                    "#startDate"
                );


            const tripType =
                document.querySelector(
                    "#tripType"
                );


            const message =
                document.querySelector(
                    "#message"
                );


            /* =============================
               FORM VALIDATION STATE
            ============================= */

            let isValid = true;


            /* =============================
               NAME VALIDATION
            ============================= */

            if (
                fullName.value.trim().length < 2
            ) {

                fullName.classList.add(
                    "is-invalid"
                );

                fullName.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                fullName.classList.remove(
                    "is-invalid"
                );

                fullName.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               EMAIL VALIDATION
            ============================= */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(
                    email.value.trim()
                )
            ) {

                email.classList.add(
                    "is-invalid"
                );

                email.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                email.classList.remove(
                    "is-invalid"
                );

                email.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               DESTINATION VALIDATION
            ============================= */

            if (
                tripDestination.value.trim()
                    .length < 2
            ) {

                tripDestination.classList.add(
                    "is-invalid"
                );

                tripDestination.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                tripDestination.classList.remove(
                    "is-invalid"
                );

                tripDestination.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               TRAVELLERS VALIDATION
            ============================= */

            const travellerCount =
                Number(
                    travellers.value
                );


            if (
                !Number.isInteger(
                    travellerCount
                )
                ||
                travellerCount < 1
                ||
                travellerCount > 20
            ) {

                travellers.classList.add(
                    "is-invalid"
                );

                travellers.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                travellers.classList.remove(
                    "is-invalid"
                );

                travellers.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               DATE VALIDATION
            ============================= */

            const today =
                new Date();


            today.setHours(
                0,
                0,
                0,
                0
            );


            const selectedDate =
                new Date(
                    startDate.value
                );


            if (
                !startDate.value
                ||
                selectedDate < today
            ) {

                startDate.classList.add(
                    "is-invalid"
                );

                startDate.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                startDate.classList.remove(
                    "is-invalid"
                );

                startDate.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               TRIP TYPE VALIDATION
            ============================= */

            if (
                !tripType.value
            ) {

                tripType.classList.add(
                    "is-invalid"
                );

                tripType.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                tripType.classList.remove(
                    "is-invalid"
                );

                tripType.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               MESSAGE VALIDATION
            ============================= */

            if (
                message.value.trim().length < 10
            ) {

                message.classList.add(
                    "is-invalid"
                );

                message.classList.remove(
                    "is-valid"
                );

                isValid = false;

            } else {

                message.classList.remove(
                    "is-invalid"
                );

                message.classList.add(
                    "is-valid"
                );

            }


            /* =============================
               STOP IF FORM INVALID
            ============================= */

            if (
                !isValid
            ) {

                return;

            }


            /* =============================
               SHOW SUCCESS MESSAGE
            ============================= */

            formSuccess.classList.remove(
                "d-none"
            );


            /* =============================
               RESET FORM
            ============================= */

            tripPlannerForm.reset();


            /* =============================
               REMOVE VALIDATION STYLES
            ============================= */

            const formControls =
                tripPlannerForm.querySelectorAll(
                    ".form-control, .form-select"
                );


            formControls.forEach(
                (control) => {

                    control.classList.remove(
                        "is-valid"
                    );

                    control.classList.remove(
                        "is-invalid"
                    );

                }
            );


            /* =============================
               HIDE SUCCESS AFTER 8 SECONDS
            ============================= */

            setTimeout(
                () => {

                    formSuccess.classList.add(
                        "d-none"
                    );

                },
                8000
            );

        }
    );
/* =====================================
   SET MINIMUM TRIP DATE
===================================== */

const startDateInput =
    document.querySelector(
        "#startDate"
    );


if (
    startDateInput
) {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            today.getDate()
        ).padStart(
            2,
            "0"
        );


    startDateInput.min =

        `${year}-${month}-${day}`;

}
}
        /* =====================================
           LOAD LIVE API DATA
        ===================================== */

        loadDestinations();

    }
);
/* =========================================
   CURRENT YEAR
========================================= */

const currentYear =
    document.querySelector(
        "#currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}