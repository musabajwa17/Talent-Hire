const tabs = document.querySelectorAll('.tab');
const upcomingSection = document.getElementById('upcoming');
const ongoingSection = document.getElementById('ongoing');
const completedSection = document.getElementById('completed');

function showTab(tabId) {
    // Hide all content sections
    upcomingSection.classList.add('hidden');
    ongoingSection.classList.add('hidden');
    completedSection.classList.add('hidden');

    // Deactivate all tabs
    tabs.forEach(tab => tab.classList.remove('active'));

    // Show the selected content section
    document.getElementById(tabId).classList.remove('hidden');

    // Activate the clicked tab
    const activeTab = document.querySelector(`.${tabId}-tab`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// Add event listeners to the tabs
tabs.forEach(tab => {
    tab.addEventListener('click', (event) => {
        // Use currentTarget to get the element which has the listener attached
        const tabId = event.currentTarget.getAttribute('data-tab');
        // Debug: check the tabId
        console.log('Clicked tab:', tabId);
        if (tabId) {
            showTab(tabId);
        }
    });
});

// Initially show the 'upcoming' tab
showTab('upcoming');
