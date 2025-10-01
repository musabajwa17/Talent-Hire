//////////Toggle Script 
  
    const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
    //////////hero section
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".provider-card");

  // Show all by default
  cards.forEach(card => card.style.display = "block");

  // Search filtering
  document.getElementById("searchBtn").addEventListener("click", () => {
    const input = document.getElementById("searchInput").value.toLowerCase();

    cards.forEach(card => {
      const content = card.textContent.toLowerCase();
      card.style.display = content.includes(input) ? "block" : "none";
    });
  });
});

// Profession category filtering
function filterProfession(profession) {
  const cards = document.querySelectorAll(".provider-card");

  cards.forEach(card => {
    const match = card.getAttribute("data-profession") === profession;
    card.style.display = match ? "block" : "none";
  });
}
//////////////chat section
 // JavaScript to handle profile selection and dynamic chat changes
        const profiles = document.querySelectorAll('.profile-item');
        const chatName = document.getElementById('chat-name');
        const chatStatus = document.getElementById('chat-status');
        const chatMessages = document.getElementById('chat-messages');
        const chatAvatar = document.getElementById('chat-avatar');
        const messageInput = document.getElementById('message-input');
        const sendMessageButton = document.getElementById('send-message');
        const voiceMessageButton = document.getElementById('voice-message');
        const searchBar = document.getElementById('search-bar');
        const filterSelect = document.getElementById('filter');
        const toggleProfileSidebarButton = document.getElementById('toggle-profile-sidebar');
        const profileSidebar = document.getElementById('profile-sidebar');

        const chatData = {
            'chat-1': {
                name: 'Ethan Hunt',
                status: 'Online',
                avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
                messages: [
                    'Hey, Good Evening Jack.............!!!',
                    'perfect!',
                    'Wow, this is really epic!',
                    'How are you?'
                ]
            },
            'chat-2': {
                name: 'Jakob Sarris',
                status: 'Online',
                avatar: 'https://randomuser.me/api/portraits/men/36.jpg',
                messages: [
                    'I\'ve scheduled service for January 12 at 2 PM.',
                    'May I call you to discuss?',
                    'Thanks for the confirmation, I will be there right on time.',
                    'Is your Home address correct?'
                ]
            },
            'chat-3': {
                name: 'Jeremy Zucker',
                status: 'Offline',
                avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
                messages: [
                    'aww',
                    'Hell, Yeah.......',
                    'woohoooo'
                ]
            },
            'chat-4': {
                name: 'Nadia Lauren',
                status: 'Away',
                avatar: 'https://randomuser.me/api/portraits/women/48.jpg',
                messages: [
                    'I\'ll get back to you shortly...',
                    'Please bear with me for a moment.'
                ]
            }
        };

        // Function to change chat and update the UI
        function updateChat(chatId) {
            const selectedChat = chatData[chatId];
            chatName.textContent = selectedChat.name;
            chatStatus.textContent = selectedChat.status;
            chatAvatar.style.backgroundImage = `url(${selectedChat.avatar})`;
            chatAvatar.classList.remove('bg-gray-300');
            chatAvatar.classList.add('bg-cover');
            
            // Update chat messages
            chatMessages.innerHTML = '';
            selectedChat.messages.forEach(msg => {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('mb-2', 'text-sm');
                messageDiv.textContent = msg;
                chatMessages.appendChild(messageDiv);
            });
        }

        // Event listener for profile selection
        profiles.forEach(profile => {
            profile.addEventListener('click', () => {
                const chatId = profile.getAttribute('data-chat');
                updateChat(chatId);
                if (profileSidebar.classList.contains('lg:hidden')) {
                    profileSidebar.classList.toggle('hidden');
                }
            });
        });

        // Send message functionality
        sendMessageButton.addEventListener('click', () => {
            const newMessage = messageInput.value.trim();
            if (newMessage !== '') {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('mb-2', 'text-sm', 'text-blue-500');
                messageDiv.textContent = newMessage;
                chatMessages.appendChild(messageDiv);
                messageInput.value = '';
            }
        });

        // Voice message functionality (dummy for now)
        voiceMessageButton.addEventListener('click', () => {
            alert('Voice message recording started!');
        });

        // Toggle the profile sidebar on mobile
        toggleProfileSidebarButton.addEventListener('click', () => {
            profileSidebar.classList.toggle('hidden');
        });

        // Filter profiles based on status
        filterSelect.addEventListener('change', () => {
            const filterValue = filterSelect.value;
            profiles.forEach(profile => {
                const profileStatus = profile.getAttribute('data-status');
                if (filterValue === 'all' || filterValue === profileStatus) {
                    profile.style.display = 'block';
                } else {
                    profile.style.display = 'none';
                }
            });
        });

        // Search bar functionality to filter profiles by name
        searchBar.addEventListener('input', () => {
            const searchTerm = searchBar.value.toLowerCase();
            profiles.forEach(profile => {
                const profileName = profile.querySelector('span').textContent.toLowerCase();
                if (profileName.includes(searchTerm)) {
                    profile.style.display = 'block';
                } else {
                    profile.style.display = 'none';
                }
            });
        });
        /////////////cart
        const addExtraButton = document.querySelector('button[text="Add"]');
    const extrasList = document.getElementById('extras-list');
    
    addExtraButton.addEventListener('click', () => {
      const newExtra = document.createElement('div');
      newExtra.classList.add('flex', 'justify-between', 'items-center', 'mt-2');
      newExtra.innerHTML = `
        <span>New Extra</span>
        <button class="text-red-500 hover:text-red-700">Remove</button>
      `;
      extrasList.appendChild(newExtra);
      
      // Handle removal of the added extra
      newExtra.querySelector('button').addEventListener('click', () => {
        extrasList.removeChild(newExtra);
      });
    });
    ///////////notifications
     document.addEventListener('DOMContentLoaded', function() {
        const notificationsIcon = document.getElementById('notificationsIcon');
        const notificationsDropdown = document.getElementById('notificationsDropdown');

        notificationsIcon.addEventListener('click', function() {
            notificationsDropdown.classList.toggle('hidden');
        });

        // Close the dropdown if the user clicks outside of it
        document.addEventListener('click', function(event) {
            if (!notificationsIcon.contains(event.target) && !notificationsDropdown.contains(event.target)) {
                notificationsDropdown.classList.add('hidden');
            }
        });
    });