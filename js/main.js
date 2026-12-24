var photoInput = document.getElementById("photoInput");
var nameInput = document.getElementById("fullNameinput");
var phonenumperInput = document.getElementById("phoneNumberinput");
var emialInput = document.getElementById("emailAddressinput");
var adressInput = document.getElementById("addressinput");
var groupInput = document.getElementById("groupinput");
var notesInput = document.getElementById("notesinput");
var cheakInput = document.getElementById("Checkboxeinput");
var cheakboxInput = document.getElementById("Checkboxeinput2");
var searchinput= document.getElementById("searchInput")
var myindex
var allcontacts = [];

if (localStorage.getItem("allcontacts") != null) {
    allcontacts = JSON.parse(localStorage.getItem("allcontacts"));
}
displayContacts()
function addcontent() {
if (nameInput.value.trim() === "" ||
    phonenumperInput.value.trim() === "" ||
    groupInput.value === "") {

    Swal.fire({
        title: "Missing Information!",
        text: "Please fill in all required fields",
        icon: "warning",
        confirmButtonText: "OK"
    });

    return;
}
    
    var contact = {
        photo: photoInput.value,
        name: nameInput.value,
        phonenumber: phonenumperInput.value,
        email: emialInput.value,
        adress: adressInput.value,
        select: groupInput.value,
        decs: notesInput.value,
        favourte: cheakInput.checked,
        emargency: cheakboxInput.checked
    };

    allcontacts.push(contact);

    localStorage.setItem("allcontacts", JSON.stringify(allcontacts));
displayContacts();

    resetinput();

    Swal.fire({
  title: "contact is added",
  icon: "success",
  draggable: true
});

    console.log(allcontacts);
}

function resetinput() {
    photoInput.value = "";
    nameInput.value = "";
    phonenumperInput.value = "";
    emialInput.value = "";
    adressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";
    cheakInput.checked = false;
    cheakboxInput.checked = false;
}

function displayContacts() {
    var cartona = "";

    for (var i = 0; i < allcontacts.length; i++) {

        var firstLetters = allcontacts[i].name
            .split(" ")
            .map(word => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

        cartona += `
        <div class="col-md-6">
            <div class="contact-card">

                <div class="contact-header">
                    <div class="contact-avatar bg-primary">
                        ${firstLetters}
                    </div>

                    <div class="contact-info">
                        <h4>${allcontacts[i].name}</h4>
                    </div>
                </div>

                <div class="contact-details">

                    <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${allcontacts[i].phonenumber}</span>
                    </div>

                    <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${allcontacts[i].email}</span>
                    </div>

                    <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${allcontacts[i].adress}</span>
                    </div>

                </div>

                <div class="contact-tags">
                    <span class="tag ${allcontacts[i].select}">
                        ${allcontacts[i].select}
                    </span>
                </div>

                <div class="contact-actions">
                    <button class="contact-action call" title="Call">
                        <i class="fas fa-phone"></i>
                    </button>

                    <button class="contact-action email" title="Email">
                        <i class="fas fa-envelope"></i>
                    </button>

                    <button class="contact-action favorite ${allcontacts[i].favourte ? 'active' : ''}">
                        <i class="fas fa-star"></i>
                    </button>

                    <button class="contact-action emergency ${allcontacts[i].emargency ? 'active' : ''}">
                        <i class="fas fa-heart"></i>
                    </button>

                    <button class="contact-action" title="Edit" 
                     onclick="setformforedit (${i})">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="contact-action delete"  onclick="deleatecontact(${i})"title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

            </div>
        </div>
        `;
    }

    document.getElementById("rowData").innerHTML = cartona;

    document.getElementById("contactsCount").innerHTML = allcontacts.length;
    updatedashboard()
}

function updatedashboard() {

    document.getElementById("totalContacts").innerHTML = allcontacts.length;

    document.getElementById("favoritesCount").innerHTML =
        allcontacts.filter(contact => contact.favourte).length;

    document.getElementById("emergencyCount").innerHTML =
        allcontacts.filter(contact => contact.emargency).length;

}
function deleatecontact(index) {

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You won't be able to recover this contact!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {

        if (result.isConfirmed) {

            allcontacts.splice(index, 1);

            localStorage.setItem("allcontacts", JSON.stringify(allcontacts));

            displayContacts();

            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success"
            });

        } else if (result.dismiss === Swal.DismissReason.cancel) {

            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your contact is safe!",
                icon: "error"
            });

        }

    });
}




function setformforedit(index) {

    myindex = index;

    nameInput.value = allcontacts[index].name;
    phonenumperInput.value = allcontacts[index].phonenumber;
    emialInput.value = allcontacts[index].email;
    adressInput.value = allcontacts[index].adress;
    groupInput.value = allcontacts[index].select;
    notesInput.value = allcontacts[index].decs;

    cheakInput.checked = allcontacts[index].favourte;
    cheakboxInput.checked = allcontacts[index].emargency;
document.getElementById("saveContactBtn").classList.add("d-none");

document.getElementById("updateContactBtn").classList.remove("d-none");

   
    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("addContactModal")
    ).show();
}


function editcontact() {

    Swal.fire({
        title: "Do you want to save the changes?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Save",
        denyButtonText: "Don't save"
    }).then((result) => {

        if (result.isConfirmed) {

            var editcontact = {
                photo: allcontacts[myindex].photo,
                name: nameInput.value,
                phonenumber: phonenumperInput.value,
                email: emialInput.value,
                adress: adressInput.value,
                select: groupInput.value,
                decs: notesInput.value,
                favourte: cheakInput.checked,
                emargency: cheakboxInput.checked
            };

            allcontacts.splice(myindex, 1, editcontact);

            localStorage.setItem("allcontacts", JSON.stringify(allcontacts));

            displayContacts();

            resetinput();

            document.getElementById("saveContactBtn").classList.remove("d-none");

            document.getElementById("updateContactBtn").classList.add("d-none");

            bootstrap.Modal.getOrCreateInstance(
                document.getElementById("addContactModal")
            ).hide();

            Swal.fire("Saved!", "Contact updated successfully", "success");

        }
        else if (result.isDenied) {

            Swal.fire("Changes are not saved", "", "info");

        }

    });
}
function searchcontact() {
    var term = searchinput.value;
    var cartouna = "";

    for (var i = 0; i < allcontacts.length; i++) {

        if (allcontacts[i].name.toLowerCase().includes(term.toLowerCase())) {

            var firstLetters = allcontacts[i].name
                .split(" ")
                .map(word => word[0])
                .join("")
                .toUpperCase();

            cartouna += `
                <div class="col-md-6">
                    <div class="contact-card">

                        <div class="contact-header">
                            <div class="contact-avatar bg-primary">
                                ${firstLetters}
                            </div>

                            <div class="contact-info">
                                <h4>${allcontacts[i].name}</h4>
                            </div>
                        </div>

                        <div class="contact-details">

                            <div class="contact-detail phone">
                                <i class="fas fa-phone"></i>
                                <span>${allcontacts[i].phonenumber}</span>
                            </div>

                            <div class="contact-detail email">
                                <i class="fas fa-envelope"></i>
                                <span>${allcontacts[i].email}</span>
                            </div>

                            <div class="contact-detail address">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${allcontacts[i].adress}</span>
                            </div>

                        </div>

                        <div class="contact-tags">
                            <span class="tag ${allcontacts[i].select}">
                                ${allcontacts[i].select}
                            </span>
                        </div>

                        <div class="contact-actions">

                            <button class="contact-action favorite ${allcontacts[i].favourte ? 'active' : ''}">
                                <i class="fas fa-star"></i>
                            </button>

                            <button class="contact-action emergency ${allcontacts[i].emargency ? 'active' : ''}">
                                <i class="fas fa-heart"></i>
                            </button>

                            <button class="contact-action" title="Edit"
                                onclick="setformforedit(${i})">
                                <i class="fas fa-edit"></i>
                            </button>

                            <button class="contact-action delete"
                                onclick="deleatecontact(${i})" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>

                        </div>

                    </div>
                </div>
            `;
        }

    
    }

    document.getElementById("rowData").innerHTML = cartouna;
}
function vqldiateallinputs(elm) {

    var value = elm.value;
    var id = elm.id;

    var regex = {
        fullNameinput: /^[A-Za-z ]{3,30}$/,
        phoneNumberinput: /^(010|011|012|015)[0-9]{8}$/,
        emailAddressinput: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        addressinput: /^.{5,100}$/,
        groupinput: /^(family|friends|work|school|other)$/,
        notesinput: /^.{0,300}$/
    };

    if (regex[id].test(value)) {
        elm.classList.add("is-valid");
        elm.classList.remove("is-invalid");

        elm.nextElementSibling.classList.add("d-none");

    } else {
        elm.classList.add("is-invalid");
        elm.classList.remove("is-valid");

        elm.nextElementSibling.classList.remove("d-none");
    }
    return 
}