// Get HTML elements by their IDs
var site_Name = document.getElementById("bookmarkName")
var site_URL = document.getElementById("bookmarkURL")
var box_info = document.getElementById("box-info")
// Initialize array to store bookmarks
var bookmarks = []
// Object for form validation
var regex = {
    bookmarkName: {
        // Matches at least 3 characters (letters, digits, or underscores)
        // and allows spaces between words
        value: /^\w{3,}(\s+\w+)*$/,
        isValid: false
    },
    bookmarkURL: {
        // Matches a valid URL format with optional "http/https" and "www"
        value: /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/,
        isValid: false
    }
}
// Check if bookmarks exist in localStorage, then load and display them
if (localStorage.getItem("bookmarksList") !== null) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarksList"))
    display_Bookmark()
}
// Function to add a new bookmark
function add_Bookmark() {
    // If validation fails, show info box and stop execution
    if (regex.bookmarkName.isValid == false || regex.bookmarkURL.isValid == false) {
        box_info.classList.remove("d-none")
        return
    }
    var bookmark = {
        name: site_Name.value,
        url: site_URL.value
    }
    bookmarks.push(bookmark)
    display_Bookmark()
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks))
    clear_Form()
}
// Function to Display all bookmarks in UI
function display_Bookmark() {
    var container = ``
    for (let i = 0; i < bookmarks.length; i++) {
        container += `
                    <tr>
                        <th scope="row">${i + 1}</th>
                        <td>${bookmarks[i].name}</td>
                        <td>
                            <a href="${bookmarks[i].url}" target="_blank" class="btn btn-visit">
                                <i class="fa-solid fa-eye pe-2"></i>
                                Visit
                            </a>
                        </td>
                        <td>
                            <button class="btn btn-delete" onclick="delete_Btn(${i})">
                                <i class="fa-solid fa-trash-can"></i>
                                Delete
                            </button>
                        </td>
                    </tr>
        `
    }
    document.getElementById("tableContent").innerHTML = container
}
// Function to clear form fields
function clear_Form() {
    site_Name.value = "";
    site_URL.value = "";
    site_Name.classList.remove("is-valid")
    site_URL.classList.remove("is-valid")
    regex.bookmarkName.isValid = false
    regex.bookmarkURL.isValid = false
}
// Function to delete a bookmark by index
function delete_Btn(element) {
    bookmarks.splice(element,1)
    display_Bookmark()
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks))
}
// Function to validate input fields
function validateInputs(element){
    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
    }
    if (element.value == "") {
        element.classList.remove("is-invalid")
    }
}
// Function to close the info alert box
function closeBtn(){
    box_info.classList.add("d-none")
}