 const cameraIcon = document.querySelector('.camera-icon');
  const profileImageInput = document.getElementById('profileImageInput');
  const profilePictureImg = document.querySelector('.profile-picture-container img');

  cameraIcon.addEventListener('click', () => {
    profileImageInput.click();
  });

  profileImageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        profilePictureImg.src = e.target.result;
        // You would typically want to upload this image to a server here
      };
      reader.readAsDataURL(file);
    }
  });
  function toggleDropdown(id) {
            const dropdown = document.getElementById(id);
            const arrow = document.querySelector(`#${id}-trigger svg`);
            dropdown.classList.toggle('hidden');
            arrow.classList.toggle('rotate-180');
        }
        /////////edit model 
          const editProfileButton = document.getElementById('editProfileButton');
        const editProfileModal = document.getElementById('editProfileModal');
        const closeModalButton = document.getElementById('closeModalButton');
        const modalContent = document.getElementById('modalContent');
        const profilePictureInput = document.getElementById('profilePictureInput');
        const nameInput = document.getElementById('name');
        const categorySelect = document.getElementById('categorySelect');
        const saveButton = document.getElementById('saveButton');


        editProfileButton.addEventListener('click', () => {
            editProfileModal.classList.remove('hidden');
            // Use a small delay before adding the scale class for the animation to work
            setTimeout(() => {
                modalContent.classList.add('scale-100');
            }, 0);
        });

        closeModalButton.addEventListener('click', () => {
            modalContent.classList.remove('scale-100');
            // Use a delay to allow the scale animation to finish before hiding the modal
            setTimeout(() => {
                editProfileModal.classList.add('hidden');
            }, 200);
        });

        editProfileModal.addEventListener('click', (event) => {
            if (event.target === editProfileModal) {
                modalContent.classList.remove('scale-100');
                setTimeout(() => {
                    editProfileModal.classList.add('hidden');
                }, 200);
            }
        });

        profilePictureInput.addEventListener('change', (event) => {
             const file = event.target.files[0];
              if (file) {
                // Handle file selection
                console.log("File selected:", file);
              }
        });

        nameInput.addEventListener('input', (event) => {
            console.log("Name input:", event.target.value);

        });

        categorySelect.addEventListener('change', (event) => {
              const selectedCategory = event.target.value;
              console.log("Selected Category:", selectedCategory);
        });

        saveButton.addEventListener('click', () => {
            console.log('Save button clicked');
            const nameValue = nameInput.value;
            const categoryValue = categorySelect.value;

             console.log("Name:", nameValue);
             console.log("Category:", categoryValue);
        });