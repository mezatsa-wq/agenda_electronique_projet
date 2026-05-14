const form = document.getElementById('contactForm');
const contactsContainer = document.getElementById('contactsContainer');
const searchInput = document.getElementById('searchInput');

let contacts = JSON.parse(localStorage.getItem('auraContacts')) || [];
let editIndex = null;

// AFFICHAGE CONTACTS
function displayContacts(filteredContacts = contacts) {

    contactsContainer.innerHTML = '';

    if(filteredContacts.length === 0) {

        contactsContainer.innerHTML = `
            <div class="no-contact">
                <i class="fa-solid fa-users"></i>
                <p>Aucun contact trouvé</p>
            </div>
        `;

        return;
    }

    filteredContacts.forEach((contact, index) => {

        const card = document.createElement('div');
        card.classList.add('contact-card');

        card.innerHTML = `

            <div class="contact-left">

                <img src="${contact.photo || 'https://randomuser.me/api/portraits/men/1.jpg'}">

                <div class="contact-info">
                    <h3>${contact.name}</h3>
                    <p>${contact.email}</p>
                    <p>${contact.phone}</p>
                    <span class="contact-profession">${contact.profession}</span>
                </div>

            </div>

            <div class="contact-actions">

                <button class="action-btn edit-btn"
                onclick="editContact(${index})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="action-btn delete-btn"
                onclick="deleteContact(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;

        contactsContainer.appendChild(card);
    });
}

// ENREGISTRER DANS LOCALSTORAGE
function saveToLocalStorage() {
    localStorage.setItem('auraContacts', JSON.stringify(contacts));
}

// AJOUT CONTACT
form.addEventListener('submit', function(e) {

    e.preventDefault();

    const contact = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        profession: document.getElementById('profession').value,
        photo: document.getElementById('photo').value
    };

    // MODIFICATION
    if(editIndex !== null) {

        contacts[editIndex] = contact;
        editIndex = null;

        document.querySelector('.save-btn').innerHTML = `
            <i class="fa-solid fa-floppy-disk"></i>
            Enregistrer le contact
        `;

    } else {

        contacts.push(contact);
    }

    saveToLocalStorage();
    displayContacts();
    form.reset();
});
// MODIFIER CONTACT
function editContact(index) {

    const contact = contacts[index];

    document.getElementById('name').value = contact.name;
    document.getElementById('email').value = contact.email;
    document.getElementById('phone').value = contact.phone;
    document.getElementById('profession').value = contact.profession;
    document.getElementById('photo').value = contact.photo;

    editIndex = index;

    document.querySelector('.save-btn').innerHTML = `
        <i class="fa-solid fa-pen"></i>
        Modifier le contact
    `;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// SUPPRIMER CONTACT
function deleteContact(index) {

    const confirmation = confirm('Voulez-vous supprimer ce contact ?');

    if(confirmation) {

        contacts.splice(index, 1);
        saveToLocalStorage();
        displayContacts();
    }
}

// RECHERCHE CONTACT
searchInput.addEventListener('input', function() {

    const value = searchInput.value.toLowerCase();

    const filteredContacts = contacts.filter(contact =>

        contact.name.toLowerCase().includes(value) ||
        contact.email.toLowerCase().includes(value) ||
        contact.phone.toLowerCase().includes(value) ||
        contact.profession.toLowerCase().includes(value)
    );

    displayContacts(filteredContacts);
});

// CONTACTS DEMO
if(contacts.length === 0) {

    contacts = [
        {
            name: 'André Gautier',
            email: 'andre@gmail.com',
            phone: '+237 670000001',
            profession: 'Professionnel',
            photo: 'https://randomuser.me/api/portraits/men/32.jpg'
        },
        {
            name: 'Sonia Buch',
            email: 'sonia@gmail.com',
            phone: '+237 670000002',
            profession: 'Collaboratrice',
            photo: 'https://randomuser.me/api/portraits/women/44.jpg'
        },
        {
            name: 'Martin Dubois',
            email: 'martin@gmail.com',
            phone: '+237 670000003',
            profession: 'Développeur',
            photo: 'https://randomuser.me/api/portraits/men/21.jpg'
        }
    ];

    saveToLocalStorage();
}

// INITIALISATION
displayContacts();
