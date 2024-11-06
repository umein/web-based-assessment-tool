// //for category choice and type
// document.addEventListener('DOMContentLoaded', function () {
//     const categoryItems = document.querySelectorAll('#categories li');
//     const typeItems = document.querySelectorAll('#types li');

//     function handleItemClick(event) {

//         const listItems = event.target.parentNode.children;
//         for (let item of listItems) {
//             item.classList.remove('selected');
//         }

//         event.target.classList.add('selected');
//     }

//     categoryItems.forEach(item => {
//         item.addEventListener('click', handleItemClick);
//     });

//     typeItems.forEach(item => {
//         item.addEventListener('click', handleItemClick);
//     });
// });

// //for edit/delete js
// document.addEventListener('DOMContentLoaded', function () {
//     const deleteButton = document.getElementById('delete-button');
//     const editButton = document.getElementById('edit-button');
//     const popupCategoryQuestionType = document.querySelector('.popup-category-questionType');
//     deleteButton.addEventListener('click', function () {
//         alert('Item deleted');
//     });

//     editButton.addEventListener('click', function () {
//         popupCategoryQuestionType.style.display = (popupCategoryQuestionType.style.display === 'block') ? 'none' : 'block';
//     });
// });

//to open and close the modal
document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('.add-new-question').onclick = function() {
        document.getElementById('addQuestionModal').style.display = 'block';
    }

    // Function to close the modal
    window.closeModal = function() {
        document.getElementById('addQuestionModal').style.display = 'none';
    }

    // Close the modal if the user clicks outside of it
    window.onclick = function(event) {
        if (event.target == document.getElementById('addQuestionModal')) {
            closeModal();
        }
    }

    // Close the modal when the user clicks on the close button
    document.querySelector('.close').onclick = function() {
        closeModal();
    }
});