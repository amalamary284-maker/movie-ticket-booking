const movieProductionDatabase = [
    { id: 301, title: "Leo", genre: "Action / Thriller", rating: "4.8", price: 180, icon: "fa-skull-crossbones", status: "Recent" },
    { id: 302, title: "Amaran", genre: "Action / Biography", rating: "4.9", price: 180, icon: "fa-shield-halved", status: "Recent" },
    { id: 303, title: "Vettaiyan", genre: "Drama / Crime", rating: "4.6", price: 180, icon: "fa-user-tie", status: "Recent" },
    { id: 304, title: "GOAT", genre: "Sci-Fi / Action", rating: "4.5", price: 180, icon: "fa-user-astronaut", status: "Recent" },
    { id: 305, title: "Jailer", genre: "Action / Crime", rating: "4.8", price: 180, icon: "fa-key", status: "Recent" },
    { id: 306, title: "Vikram", genre: "Action / Thriller", rating: "4.9", price: 180, icon: "fa-mask", status: "Recent" },
    { id: 307, title: "Ponniyin Selvan: 2", genre: "Epic / Drama", rating: "4.7", price: 180, icon: "fa-crown", status: "Recent" },
    { id: 308, title: "Thunivu", genre: "Action / Heist", rating: "4.3", price: 180, icon: "fa-money-check-dollar", status: "Recent" },
    { id: 309, title: "Varisu", genre: "Family / Drama", rating: "4.2", price: 180, icon: "fa-house-chimney-window", status: "Recent" },
    { id: 310, title: "Maaveeran", genre: "Fantasy / Action", rating: "4.6", price: 180, icon: "fa-pen-nib", status: "Recent" },
    { id: 311, title: "Mark Antony", genre: "Sci-Fi / Comedy", rating: "4.4", price: 180, icon: "fa-phone-volume", status: "Recent" },
    { id: 312, title: "Captain Miller", genre: "Period / Action", rating: "4.5", price: 180, icon: "fa-explosion", status: "Recent" },
    { id: 313, title: "Ayalaan", genre: "Sci-Fi / Adventure", rating: "4.3", price: 180, icon: "fa-handshake", status: "Recent" },
    { id: 314, title: "Garudan", genre: "Action / Drama", rating: "4.5", price: 180, icon: "fa-hand-fist", status: "Recent" },
    { id: 315, title: "Maharaja", genre: "Thriller / Mystery", rating: "4.9", price: 180, icon: "fa-chair", status: "Recent" },
    { id: 316, title: "DC", genre: "Action / Thriller", rating: "TBA", price: 180, icon: "fa-anchor", status: "Upcoming" },
    { id: 317, title: "Vishwanathan & Son", genre: "Action / Crime", rating: "TBA", price: 180, icon: "fa-dice", status: "Upcoming" },
    { id: 318, title: "Irumudi", genre: "Period / Crime", rating: "TBA", price: 180, icon: "fa-mountain-sun", status: "Upcoming" },
    { id: 319, title: "Sardar 2", genre: "Epic / Fantasy", rating: "TBA", price: 180, icon: "fa-bullseye", status: "Upcoming" },
    { id: 320, title: "Ranabaali", genre: "Action / Political", rating: "TBA", price: 180, icon: "fa-flag", status: "Upcoming" },
    { id: 321, title: "Jailer 2", genre: "Epic / Gangster", rating: "TBA", price: 180, icon: "fa-gun", status: "Upcoming" },
    { id: 322, title: "Dharman", genre: "Gangster / Crime", rating: "TBA", price: 180, icon: "fa-ship", status: "Upcoming" },
    { id: 323, title: "Varnasi", genre: "Rom-Com / Sci-Fi", rating: "TBA", price: 140, icon: "fa-heart-pulse", status: "Upcoming" },
    { id: 324, title: "Rakkaiye", genre: "Youth / Drama", rating: "TBA", price: 130, icon: "fa-dragon", status: "Upcoming" },
    { id: 325, title: "Om", genre: "Espionage / Action", rating: "TBA", price: 160, icon: "fa-passport", status: "Upcoming" },
    { id: 326, title: "Delivert Boy", genre: "Action / Mass", rating: "TBA", price: 180, icon: "fa-bolt", status: "Upcoming" },
    { id: 327, title: "Flag", genre: "Sci-Fi / Thriller", rating: "TBA", price: 130, icon: "fa-dna", status: "Upcoming" },
    { id: 328, title: "Hi", genre: "Action / Universe", rating: "TBA", price: 190, icon: "fa-truck-moving", status: "Upcoming" },
    { id: 329, title: "Immortal", genre: "Adventure / Mystery", rating: "TBA", price: 140, icon: "fa-compass", status: "Upcoming" },
    { id: 330, title: "Dharman", genre: "Action / Realism", rating: "TBA", price: 150, icon: "fa-jedi", status: "Upcoming" }
];

const regionalTheatersMapping = {
    "Tirunelveli": ["Ram Cinemas", "MuthuRam Cinemas", "Alangar Theatre"],
    "Alangulam": ["TPV Multiplex ,A/C"],
    "Ambai": ["Kalyani Theatre", "Sri Balaji Cinemas"]
};

let targetActiveMovieNode = null;
let selectedSeatsTokenArray = [];
let catalogActiveStatusFilter = "all";
let activeUserSelectedCity = "Tirunelveli";
let activeUserSelectedTheater = "";
let activeUserSelectedDateToken = "";
let calculatedFinalGrossTotal = 0;
let qrEngineInstanceRegister = null;

let globallyStoredAuthorizedBookingsRegistry = [];

// NEW: profile-related state
let loggedInUserEmail = "";
let userJoinedDateLabel = "";

const auditoriumGridConfig = { rows: 6, columns: 12, aisleIndexGaps: [4, 8] };

const appSplashScreen = document.getElementById('appSplashScreen');
const splashProgressBar = document.getElementById('splashProgressBar');
const appLoginViewport = document.getElementById('appLoginViewport');
const secureLoginForm = document.getElementById('secureLoginForm');
const loginCardAnchor = document.querySelector('.login-card-anchor');
const appMainDashboard = document.getElementById('appMainDashboard');
const filterConsoleNode = document.getElementById('filterConsoleNode');
const catalogTargetNode = document.getElementById('catalogTargetNode');
const masterGlobalSearch = document.getElementById('masterGlobalSearch');
const appSeatingPage = document.getElementById('appSeatingPage');
const closeSeatingPageBtn = document.getElementById('closeSeatingPageBtn');
const auditoriumFloorNode = document.getElementById('auditoriumFloorNode');

const userRegionSelectorDropdown = document.getElementById('userRegionSelectorDropdown');
const theaterSlotSelectorNode = document.getElementById('theaterSlotSelectorNode');
const dynamicLiveDateSchedulerContainer = document.getElementById('dynamicLiveDateSchedulerContainer');

const seatPageMovieTitle = document.getElementById('seatPageMovieTitle');
const seatPageMovieGenre = document.getElementById('seatPageMovieGenre');
const footerSeatsCount = document.getElementById('footerSeatsCount');
const footerGrossTotal = document.getElementById('footerGrossTotal');
const footerCheckoutBtn = document.getElementById('footerCheckoutBtn');

const securePaymentOverlay = document.getElementById('securePaymentOverlay');
const qrModalTotalLabel = document.getElementById('qrModalTotalLabel');
const cancelPaymentBtnNode = document.getElementById('cancelPaymentBtnNode');
const simulatePaymentScanBtn = document.getElementById('simulatePaymentScanBtn');
const liveGeneratedQRCodeContainer = document.getElementById('liveGeneratedQRCodeContainer');
const pollingStatusMessage = document.getElementById('pollingStatusMessage');
const payMethodTabs = document.querySelectorAll('.pay-method-tab');
const directUPILinkTrigger = document.getElementById('directUPILinkTrigger');

const movieDeckViewPanelContainer = document.getElementById('movieDeckViewPanelContainer');
const bookingHistoryViewPanelContainer = document.getElementById('bookingHistoryViewPanelContainer');
const historyTabTriggerBtn = document.getElementById('historyTabTriggerBtn');
const backToCatalogFromHistoryBtn = document.getElementById('backToCatalogFromHistoryBtn');
const historyRecordsTargetNode = document.getElementById('historyRecordsTargetNode');
const searchBarWrapperNode = document.getElementById('searchBarWrapperNode');

// logout + password toggle node refs
const logoutTriggerBtn = document.getElementById('logoutTriggerBtn');
const togglePasswordEyeIcon = document.getElementById('togglePasswordEyeIcon');
const loginEmailField = document.getElementById('loginEmailField');
const loginPasswordField = document.getElementById('loginPasswordField');

// profile node refs
const profileTriggerBtn = document.getElementById('profileTriggerBtn');
const profileDetailsOverlay = document.getElementById('profileDetailsOverlay');
const closeProfileOverlayBtn = document.getElementById('closeProfileOverlayBtn');
const profileLogoutFromModalBtn = document.getElementById('profileLogoutFromModalBtn');

function switchApplicationPage(activePanelNode, targetPanelNode) {
    activePanelNode.classList.add('view-exit-fade');
    activePanelNode.classList.remove('view-active-panel');
    setTimeout(() => {
        activePanelNode.classList.add('app-hidden');
        activePanelNode.classList.remove('view-exit-fade');
        targetPanelNode.classList.remove('app-hidden');
        requestAnimationFrame(() => {
            targetPanelNode.classList.add('view-active-panel');
        });
    }, 400);
}

window.addEventListener('DOMContentLoaded', () => {
    let progressVal = 0;
    const tracker = setInterval(() => {
        progressVal += 5;
        if (splashProgressBar) splashProgressBar.style.width = `${progressVal}%`;
        if (progressVal >= 100) {
            clearInterval(tracker);
            if (appSplashScreen) {
                appSplashScreen.style.opacity = '0';
                setTimeout(() => {
                    appSplashScreen.classList.add('app-hidden');
                    if (appLoginViewport) appLoginViewport.classList.add('view-active-panel');
                }, 400);
            }
        }
    }, 12);
});

// ---------- PASSWORD SHOW/HIDE TOGGLE ----------
if (togglePasswordEyeIcon) {
    togglePasswordEyeIcon.addEventListener('click', () => {
        const isHidden = loginPasswordField.type === 'password';
        loginPasswordField.type = isHidden ? 'text' : 'password';
        togglePasswordEyeIcon.classList.toggle('fa-eye');
        togglePasswordEyeIcon.classList.toggle('fa-eye-slash');
    });
}

if (secureLoginForm) {
    secureLoginForm.addEventListener('submit', () => {
        loggedInUserEmail = loginEmailField.value || "guest@moviehub.com";
        userJoinedDateLabel = "July 2026";

        if (loginCardAnchor) loginCardAnchor.classList.add('login-success-shake');
        setTimeout(() => {
            bootCatalogDashboardSystem();
            switchApplicationPage(appLoginViewport, appMainDashboard);
        }, 500);
    });
}

// ---------- LOGOUT FUNCTIONALITY ----------
if (logoutTriggerBtn) {
    logoutTriggerBtn.addEventListener('click', () => {
        const confirmLogout = confirm("Are you sure you want to logout?");
        if (!confirmLogout) return;

        selectedSeatsTokenArray = [];
        targetActiveMovieNode = null;

        if (loginPasswordField) {
            loginPasswordField.value = "";
            loginPasswordField.type = "password";
        }
        if (loginEmailField) loginEmailField.value = "";
        if (togglePasswordEyeIcon) {
            togglePasswordEyeIcon.classList.remove('fa-eye-slash');
            togglePasswordEyeIcon.classList.add('fa-eye');
        }

        if (bookingHistoryViewPanelContainer) bookingHistoryViewPanelContainer.classList.add('app-hidden');
        if (movieDeckViewPanelContainer) movieDeckViewPanelContainer.classList.remove('app-hidden');

        switchApplicationPage(appMainDashboard, appLoginViewport);
    });
}

function bootCatalogDashboardSystem() {
    if (filterConsoleNode) {
        filterConsoleNode.innerHTML = `
            <button class="filter-chip active-chip" data-filter="all">All Tamil Movies (30)</button>
            <button class="filter-chip" data-filter="Recent">Recent Blockbusters</button>
            <button class="filter-chip" data-filter="Upcoming">Upcoming Releases</button>
        `;
    }
    deployCatalogCards(movieProductionDatabase);

    if (userRegionSelectorDropdown) {
        userRegionSelectorDropdown.addEventListener('change', (e) => {
            activeUserSelectedCity = e.target.value;
        });
    }

    if (filterConsoleNode) {
        filterConsoleNode.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-chip')) {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active-chip'));
                e.target.classList.add('active-chip');
                catalogActiveStatusFilter = e.target.getAttribute('data-filter');
                deployCatalogCards(movieProductionDatabase);
            }
        });
    }

    if (masterGlobalSearch) {
        masterGlobalSearch.addEventListener('input', (e) => {
            const token = e.target.value.toLowerCase();
            const matching = movieProductionDatabase.filter(m =>
                m.title.toLowerCase().includes(token) || m.genre.toLowerCase().includes(token)
            );
            deployCatalogCards(matching);
        });
    }

    if (historyTabTriggerBtn) {
        historyTabTriggerBtn.addEventListener('click', () => {
            movieDeckViewPanelContainer.classList.add('app-hidden');
            bookingHistoryViewPanelContainer.classList.remove('app-hidden');
            renderBookingHistoryRecords();
        });
    }

    if (backToCatalogFromHistoryBtn) {
        backToCatalogFromHistoryBtn.addEventListener('click', () => {
            bookingHistoryViewPanelContainer.classList.add('app-hidden');
            movieDeckViewPanelContainer.classList.remove('app-hidden');
        });
    }
}

function deployCatalogCards(collection) {
    if (!catalogTargetNode) return;
    catalogTargetNode.innerHTML = '';
    const viewable = collection.filter(m => catalogActiveStatusFilter === "all" || m.status === catalogActiveStatusFilter);

    viewable.forEach(movie => {
        const itemCard = document.createElement('div');
        itemCard.className = 'movie-card-item';

        itemCard.innerHTML = `
            <div class="card-media-viewport">
                <span class="card-category-badge" ${movie.status === "Upcoming" ? "style='border-color:#ff0066; color:#ff0066;'" : ""}>${movie.status}</span>
                <i class="fa-solid ${movie.icon}"></i>
            </div>
            <div class="card-details-info-pad">
                <h4 class="card-main-title">${movie.title}</h4>
                <div class="card-meta-metrics-row">
                    <span><i class="fa-solid fa-star star-tint"></i> ${movie.rating}</span>
                    <span>${movie.status === "Upcoming" ? "TBA" : "₹180 / ₹250"}</span>
                </div>
                <div class="card-action-btn-node">${movie.status === "Upcoming" ? "Notify Me" : "Book Tickets"}</div>
            </div>`;

        itemCard.addEventListener('click', () => routeNavigationToSeatingPage(movie));
        catalogTargetNode.appendChild(itemCard);
    });
}

function populateDynamicBookingParameters() {
    if (theaterSlotSelectorNode) {
        theaterSlotSelectorNode.innerHTML = '';
        const activeTheaters = regionalTheatersMapping[activeUserSelectedCity] || [];
        activeTheaters.forEach(theater => {
            const option = document.createElement('option');
            option.value = theater;
            option.innerText = theater;
            theaterSlotSelectorNode.appendChild(option);
        });
        activeUserSelectedTheater = activeTheaters[0] || "";
        theaterSlotSelectorNode.addEventListener('change', (e) => {
            activeUserSelectedTheater = e.target.value;
        });
    }

    if (dynamicLiveDateSchedulerContainer) {
        dynamicLiveDateSchedulerContainer.innerHTML = '';
        const currentLiveBaseDate = new Date(2026, 6, 20);
        const daysArray = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        for (let i = 0; i < 5; i++) {
            const calculatedDate = new Date(currentLiveBaseDate);
            calculatedDate.setDate(currentLiveBaseDate.getDate() + i);

            const dayName = daysArray[calculatedDate.getDay()];
            const dayNum = calculatedDate.getDate();
            const tokenStr = `${dayName} ${dayNum}`;

            const dateChip = document.createElement('div');
            dateChip.className = `date-booking-pill-chip ${i === 0 ? 'selected-date-chip' : ''}`;
            if (i === 0) activeUserSelectedDateToken = tokenStr;

            dateChip.innerHTML = `<span class="chip-d-name">${dayName}</span><span class="chip-d-num">${dayNum}</span>`;
            dateChip.addEventListener('click', () => {
                document.querySelectorAll('.date-booking-pill-chip').forEach(c => c.classList.remove('selected-date-chip'));
                dateChip.classList.add('selected-date-chip');
                activeUserSelectedDateToken = tokenStr;
            });
            dynamicLiveDateSchedulerContainer.appendChild(dateChip);
        }
    }
}

function routeNavigationToSeatingPage(movie) {
    if (movie.status === "Upcoming") {
        alert(`🔔 ALERT ENABLED 🔔\n\nYou will be notified instantly when reservation opens for ${movie.title}.`);
        return;
    }

    targetActiveMovieNode = movie;
    selectedSeatsTokenArray = [];

    if (seatPageMovieTitle) seatPageMovieTitle.innerText = movie.title;
    if (seatPageMovieGenre) seatPageMovieGenre.innerText = `${movie.genre} • High-End Cinematic Spatial Stream`;

    populateDynamicBookingParameters();
    buildRealisticAuditoriumFloor();
    updateStickyLedgerFooter();
    switchApplicationPage(appMainDashboard, appSeatingPage);
}

if (closeSeatingPageBtn) {
    closeSeatingPageBtn.addEventListener('click', () => {
        switchApplicationPage(appSeatingPage, appMainDashboard);
    });
}

function buildRealisticAuditoriumFloor() {
    if (!auditoriumFloorNode) return;
    auditoriumFloorNode.innerHTML = '';

    for (let r = 0; r < auditoriumGridConfig.rows; r++) {
        const rowMarkerLetter = String.fromCharCode(65 + r);
        const rowBlock = document.createElement('div');
        rowBlock.className = 'theater-row-block';

        const isPlatinumTier = (r < 3);
        const tierLabelString = isPlatinumTier ? `[Plat] ${rowMarkerLetter}` : `[Gold] ${rowMarkerLetter}`;
        const finalSeatPrice = isPlatinumTier ? 250 : 180;

        const sideLabel = document.createElement('div');
        sideLabel.className = 'row-letter-label';
        sideLabel.innerText = tierLabelString;
        rowBlock.appendChild(sideLabel);

        const seatsCluster = document.createElement('div');
        seatsCluster.className = 'row-seats-cluster';
        let activeSeatNumberCounter = 1;

        for (let c = 1; c <= auditoriumGridConfig.columns; c++) {
            if (auditoriumGridConfig.aisleIndexGaps.includes(c)) {
                const aisleGap = document.createElement('div');
                aisleGap.className = 'seat-aisle-space-gap';
                seatsCluster.appendChild(aisleGap);
            }

            const chairNode = document.createElement('div');
            chairNode.className = `premium-theater-chair ${isPlatinumTier ? 'tier-platinum' : 'tier-gold'}`;

            const blockStateFormula = ((r * 2 + c * 5) % 4 === 0);
            if (blockStateFormula) {
                chairNode.classList.add('occupied-state');
            } else {
                const globalSeatStringToken = `${rowMarkerLetter}-${activeSeatNumberCounter}`;
                chairNode.setAttribute('data-token', globalSeatStringToken);

                const seatObject = { id: globalSeatStringToken, tier: isPlatinumTier ? "Platinum" : "Golden", price: finalSeatPrice };

                chairNode.addEventListener('click', () => toggleChairSelectionState(chairNode, seatObject));
                activeSeatNumberCounter++;
            }
            seatsCluster.appendChild(chairNode);
        }
        rowBlock.appendChild(seatsCluster);
        auditoriumFloorNode.appendChild(rowBlock);
    }
}

function toggleChairSelectionState(chairElement, seatObj) {
    if (chairElement.classList.contains('selected-state')) {
        chairElement.classList.remove('selected-state');
        selectedSeatsTokenArray = selectedSeatsTokenArray.filter(t => t.id !== seatObj.id);
    } else {
        chairElement.classList.add('selected-state');
        selectedSeatsTokenArray.push(seatObj);
    }
    updateStickyLedgerFooter();
}

function updateStickyLedgerFooter() {
    if (!footerSeatsCount || !targetActiveMovieNode) return;
    const count = selectedSeatsTokenArray.length;
    footerSeatsCount.innerText = `${count} Chairs Selected`;

    calculatedFinalGrossTotal = selectedSeatsTokenArray.reduce((acc, seat) => acc + seat.price, 0);
    footerGrossTotal.innerText = `₹${calculatedFinalGrossTotal}.00`;

    if (footerCheckoutBtn) footerCheckoutBtn.disabled = count === 0;
}

// ====================================================
// PAYMENT TAB CONTROLLERS & DYNAMIC UPI ENGINE CALLS
// ====================================================
payMethodTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        const targetTab = e.currentTarget;
        const selectedMethod = targetTab.getAttribute('data-method');

        payMethodTabs.forEach(t => t.classList.remove('active-method'));
        targetTab.classList.add('active-method');

        document.getElementById('contentUPIIntent').classList.add('app-hidden');
        document.getElementById('contentQRScan').classList.add('app-hidden');
        document.getElementById('contentCardPay').classList.add('app-hidden');

        if (selectedMethod === 'upi') document.getElementById('contentUPIIntent').classList.remove('app-hidden');
        if (selectedMethod === 'qr') document.getElementById('contentQRScan').classList.remove('app-hidden');
        if (selectedMethod === 'card') document.getElementById('contentCardPay').classList.remove('app-hidden');

        if (pollingStatusMessage) pollingStatusMessage.innerText = `Switched to ${selectedMethod.toUpperCase()} pipeline. Awaiting confirmation...`;
    });
});

if (footerCheckoutBtn) {
    footerCheckoutBtn.addEventListener('click', () => {
        if (qrModalTotalLabel) qrModalTotalLabel.innerText = footerGrossTotal.innerText;

        payMethodTabs.forEach(t => t.classList.remove('active-method'));
        document.getElementById('tabUPIIntent').classList.add('active-method');
        document.getElementById('contentUPIIntent').classList.remove('app-hidden');
        document.getElementById('contentQRScan').classList.add('app-hidden');
        document.getElementById('contentCardPay').classList.add('app-hidden');

        if (liveGeneratedQRCodeContainer) liveGeneratedQRCodeContainer.innerHTML = '';
        if (pollingStatusMessage) pollingStatusMessage.innerText = "Awaiting verification clearance triggers...";

        const simulatedMerchantVPA = "moviehubcinemas@hdfcbank";
        const merchantLegalName = "MovieHub Multiplex Limited";
        const strictUPILinkURI = `upi://pay?pa=${simulatedMerchantVPA}&pn=${encodeURIComponent(merchantLegalName)}&am=${calculatedFinalGrossTotal}&cu=INR`;

        if (directUPILinkTrigger) directUPILinkTrigger.setAttribute('href', strictUPILinkURI);

        if (liveGeneratedQRCodeContainer) {
            qrEngineInstanceRegister = new QRCode(liveGeneratedQRCodeContainer, {
                text: strictUPILinkURI,
                width: 166,
                height: 166,
                colorDark: "#000000",
                colorLight: "#ffffff"
            });
        }

        securePaymentOverlay.classList.remove('app-hidden');
    });
}

if (cancelPaymentBtnNode) {
    cancelPaymentBtnNode.addEventListener('click', () => {
        securePaymentOverlay.classList.add('app-hidden');
    });
}

if (simulatePaymentScanBtn) {
    simulatePaymentScanBtn.addEventListener('click', () => {
        pollingStatusMessage.innerText = "Verifying transaction with bank network...";
        simulatePaymentScanBtn.disabled = true;

        setTimeout(() => {
            pollingStatusMessage.innerText = "✅ Payment Authorized Successfully!";

            const seatIdsJoined = selectedSeatsTokenArray.map(s => s.id).join(", ");
            const newBookingRecord = {
                bookingId: `MH-${Date.now().toString().slice(-8)}`,
                movieTitle: targetActiveMovieNode.title,
                city: activeUserSelectedCity,
                theater: activeUserSelectedTheater,
                dateToken: activeUserSelectedDateToken,
                seats: seatIdsJoined,
                total: calculatedFinalGrossTotal
            };
            globallyStoredAuthorizedBookingsRegistry.push(newBookingRecord);

            setTimeout(() => {
                securePaymentOverlay.classList.add('app-hidden');
                simulatePaymentScanBtn.disabled = false;
                pollingStatusMessage.innerText = "Awaiting gateway authorization parameters...";

                printBookingReceipt(newBookingRecord);
                switchApplicationPage(appSeatingPage, appMainDashboard);
            }, 900);
        }, 1200);
    });
}

function renderBookingHistoryRecords() {
    if (!historyRecordsTargetNode) return;
    historyRecordsTargetNode.innerHTML = '';

    if (globallyStoredAuthorizedBookingsRegistry.length === 0) {
        historyRecordsTargetNode.innerHTML = `<p class="empty-history-placeholder">No bookings yet. Book a movie to see it here.</p>`;
        return;
    }

    globallyStoredAuthorizedBookingsRegistry.forEach(record => {
        const voucher = document.createElement('div');
        voucher.className = 'historical-voucher-node';
        voucher.innerHTML = `
            <div class="v-film-title">${record.movieTitle}</div>
            <div class="v-details-mesh">
                <span>Theater:</span> <span>${record.theater}</span><br>
                <span>Date:</span> <span>${record.dateToken}</span><br>
                <span>Seats:</span> <span>${record.seats}</span>
            </div>
            <div class="v-footer-invoice-row">
                <span class="v-total-price-string">₹${record.total}.00</span>
                <button class="v-reprint-receipt-trigger-btn" data-booking-id="${record.bookingId}">Reprint</button>
            </div>
        `;
        voucher.querySelector('.v-reprint-receipt-trigger-btn').addEventListener('click', () => {
            printBookingReceipt(record);
        });
        historyRecordsTargetNode.appendChild(voucher);
    });
}

function printBookingReceipt(record) {
    document.getElementById('p-movie').innerText = record.movieTitle;
    document.getElementById('p-location').innerText = record.city;
    document.getElementById('p-theater').innerText = record.theater;
    document.getElementById('p-date').innerText = record.dateToken;
    document.getElementById('p-seats').innerText = record.seats;
    document.getElementById('p-total').innerText = `₹${record.total}.00`;

    const printContents = document.getElementById('hiddenPrintInvoiceTemplate').innerHTML;
    const printWindow = window.open('', '_blank', 'width=400,height=600');
    printWindow.document.write(`<html><head><title>MovieHub Ticket</title></head><body>${printContents}</body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}

// ---------- PROFILE OVERLAY LOGIC ----------
function openProfileOverlay() {
    const namePart = loggedInUserEmail.split('@')[0];
    document.getElementById('profileNameDisplay').innerText = namePart || "Guest User";
    document.getElementById('profileEmailDisplay').innerText = loggedInUserEmail;
    document.getElementById('profileTotalBookings').innerText = globallyStoredAuthorizedBookingsRegistry.length;
    document.getElementById('profileCityDisplay').innerText = activeUserSelectedCity;
    document.getElementById('profileDetailEmail').innerText = loggedInUserEmail;
    document.getElementById('profileDetailCity').innerText = activeUserSelectedCity;
    document.getElementById('profileDetailJoined').innerText = userJoinedDateLabel;

    profileDetailsOverlay.classList.remove('app-hidden');
}

if (profileTriggerBtn) {
    profileTriggerBtn.addEventListener('click', openProfileOverlay);
}

if (closeProfileOverlayBtn) {
    closeProfileOverlayBtn.addEventListener('click', () => {
        profileDetailsOverlay.classList.add('app-hidden');
    });
}

if (profileLogoutFromModalBtn) {
    profileLogoutFromModalBtn.addEventListener('click', () => {
        profileDetailsOverlay.classList.add('app');
        logoutTriggerBtn.click();
    });
}