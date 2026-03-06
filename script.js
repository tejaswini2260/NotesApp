const API_URL = "http://localhost:5500/notes";

// Load notes
async function fetchNotes() {
    const res = await fetch(API_URL);
    const notes = await res.json();

    const list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach(note => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${note.content}
            <button onclick="editNote('${note._id}', '${note.content}')">Edit</button>
            <button onclick="deleteNote('${note._id}')">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Add note
async function addNote() {
    const input = document.getElementById("noteInput");
    const content = input.value;

    if (!content) return alert("Enter note");

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content })
    });

    input.value = "";
    fetchNotes();
}

// Delete note
async function deleteNote(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    fetchNotes();
}

// Edit note
async function editNote(id, oldContent) {
    const newContent = prompt("Edit note:", oldContent);

    if (!newContent) return;

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newContent })
    });

    fetchNotes();
}

// Initial load
fetchNotes();