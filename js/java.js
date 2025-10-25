let bookmarks = [];

// Load bookmarks from storage
function loadBookmarks() {
    const saved = localStorage.getItem('bookmarks');
    if (saved) {
        bookmarks = JSON.parse(saved);
        displayBookmarks();
    }
}

// Save bookmarks to storage
function saveBookmarks() {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

// Validate URL
function isValidURL(url) {
    const pattern = /^(https?:\/\/)[^\s$.?#].[^\s]*$/i;
    return pattern.test(url);
}

// Display bookmarks in table
function displayBookmarks() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    bookmarks.forEach((bookmark, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${bookmark.name}</td>
            <td><button class="btn btn-info btn-sm" onclick="visitSite(${index})">visit</button></td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteBookmark(${index})">delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Add bookmark
document.getElementById('bookmarkForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('siteName');
    const urlInput = document.getElementById('siteURL');
    
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    
    // Reset validation
    nameInput.classList.remove('is-invalid');
    urlInput.classList.remove('is-invalid');
    
    let valid = true;
    
    // Validate name
    if (name === '') {
        nameInput.classList.add('is-invalid');
        valid = false;
    }
    
    // Validate URL
    if (!isValidURL(url)) {
        urlInput.classList.add('is-invalid');
        valid = false;
    }
    
    if (valid) {
        bookmarks.push({ name: name, url: url });
        saveBookmarks();
        displayBookmarks();
        
        // Clear form
        nameInput.value = '';
        urlInput.value = '';
    }
});

// Visit site
function visitSite(index) {
    window.open(bookmarks[index].url, '_blank');
}

// Delete bookmark
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    saveBookmarks();
    displayBookmarks();
}

// Load bookmarks on page load
loadBookmarks();