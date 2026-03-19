// ========================
// Select elements
// ========================
let regForm = document.querySelector(".register-form");
let allInput = regForm.querySelectorAll("input");
let buttons = regForm.querySelectorAll("button");
let updateBtn = buttons[0];
let submitBtn = buttons[1];
let closeBtn = document.querySelector(".btn-close");
let searchEl = document.querySelector(".search");

let regList = document.querySelector(".regList");
let addBtn = document.querySelector(".add-btn");

let allRegData = [];
let url = "";

// ========================
// LOAD DATA FROM STORAGE
// ========================
if (localStorage.getItem("allRegData") != null) {
    allRegData = JSON.parse(localStorage.getItem("allRegData"));
}

// ========================
// SAVE DATA
// ========================
const saveData = () => {
    localStorage.setItem("allRegData", JSON.stringify(allRegData));
};

// ========================
// ADD USER
// ========================
regForm.onsubmit = (e) => {
    e.preventDefault();

    let checkEmail = allRegData.find((data) => data.email === allInput[1].value);

    if (!checkEmail) {
        allRegData.push({
            name: allInput[0].value,
            email: allInput[1].value,
            mobile: allInput[2].value,
            dob: allInput[3].value,
            profile: url || "profile.jpg",
        });

        saveData();

        swal("Inserted!", "User added successfully", "success");

        closeBtn.click();
        regForm.reset();
        url = "";

        getRegData();
    } else {
        swal("Email already exists!", "Failed", "warning");
    }
};

// ========================
// DISPLAY DATA
// ========================
const getRegData = () => {
    regList.innerHTML = "";

    allRegData.forEach((data, index) => {
        regList.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td><img src="${data.profile}" width="40"></td>
            <td>${data.name}</td>
            <td>${data.email}</td>
            <td>${data.mobile}</td>
            <td>${data.dob}</td>
            <td>
                <button data='${JSON.stringify(data)}' class="edit-btn btn btn-primary btn-sm">
                    Edit
                </button>
                <button index="${index}" class="del-btn btn btn-danger btn-sm">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    attachActions();
};

// ========================
// EDIT + DELETE
// ========================
const attachActions = () => {

    // DELETE
    let allDelBtn = document.querySelectorAll(".del-btn");

    allDelBtn.forEach(btn => {
        btn.onclick = () => {
            let index = btn.getAttribute("index");

            allRegData.splice(index, 1);
            saveData();

            swal("Deleted!", "User removed", "success");

            getRegData();
        };
    });

    // EDIT
    let allEditBtn = document.querySelectorAll(".edit-btn");

    allEditBtn.forEach(btn => {
        btn.onclick = () => {

            let data = JSON.parse(btn.getAttribute("data"));

            addBtn.click(); // open modal

            allInput[0].value = data.name;
            allInput[1].value = data.email;
            allInput[2].value = data.mobile;
            allInput[3].value = data.dob;

            url = data.profile;

            updateBtn.disabled = false;
            submitBtn.disabled = true;

            // FIX IMPORTANT
            updateBtn.onclick = null;

            updateBtn.onclick = () => {

                let index = allRegData.findIndex(u => u.email === data.email);

                allRegData[index] = {
                    name: allInput[0].value,
                    email: allInput[1].value,
                    mobile: allInput[2].value,
                    dob: allInput[3].value,
                    profile: url || data.profile,
                };

                saveData();

                swal("Updated!", "User updated successfully", "success");

                closeBtn.click();
                regForm.reset();
                url = "";

                getRegData();

                updateBtn.disabled = true;
                submitBtn.disabled = false;
            };
        };
    });
};

// ========================
// PROFILE UPLOAD
// ========================
allInput[4].addEventListener("change", () => {
    if (allInput[4].files.length === 0) return;

    let reader = new FileReader();
    reader.readAsDataURL(allInput[4].files[0]);

    reader.onload = (e) => {
        url = e.target.result;
    };
});

// ========================
// SEARCH
// ========================
const search = () => {
    let value = searchEl.value.toLowerCase();
    let tr = regList.querySelectorAll("tr");

    tr.forEach(row => {
        let tds = row.querySelectorAll("td");

        let name = tds[2].innerText.toLowerCase();
        let email = tds[3].innerText.toLowerCase();
        let mobile = tds[4].innerText.toLowerCase();

        if (name.includes(value) || email.includes(value) || mobile.includes(value)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
};

searchEl.oninput = search;

// ========================
// INIT
// ========================
updateBtn.disabled = true;
getRegData();