const badgeForm = document.getElementById('badgeForm');
const downloadBadge = document.getElementById('dwnBadge');

badgeForm.addEventListener('submit', function (event) {
    event.preventDefault();

    // Hide the form container
    const formContainer = document.getElementById('formContainer');
    formContainer.style.display = 'none';

    // Get the values from the form fields
    const eventname = document.getElementById('eventname').value;
    const name = document.getElementById('name').value;
    const designation = document.getElementById('designation').value;
    const company = document.getElementById('company').value;
    const access = document.getElementById('access').value;
    const rollno = document.getElementById('rollno').value;
    const studentid = document.getElementById('studentid').value;
    const employeeid = document.getElementById('employeeid').value;
    const address = document.getElementById('address').value;

    // Handle image upload
    const photoInput = document.getElementById('photo');
    const photoFile = photoInput.files[0];
    const reader = new FileReader();

    reader.onloadend = function () {
        // Set the photo on the badge
        const badgePhoto = document.getElementById('badgePhoto');
        badgePhoto.src = reader.result;

        // Set the badge details
        document.getElementById('badgeEvent').innerText = eventname;
        document.getElementById('badgeName').innerText = name;
        document.getElementById('badgeDesignation').innerText = designation;
        document.getElementById('badgeCompany').innerText = company;
        document.getElementById('badgeAccessLevel').innerText = access;

        // Hide sensitive information but include in QR code
        document.getElementById('badgeRollNumber').style.display = 'none';
        document.getElementById('badgeStudentID').style.display = 'none';
        document.getElementById('badgeEmployeeID').style.display = 'none';
        document.getElementById('badgeAddress').style.display = 'none';

        // Show the badge
        const badge = document.getElementById('badge');
        badge.style.display = 'block';

        // Generate QR code with hidden details
        $('#qrcode').empty();  // Clear any previous QR code
        $('#qrcode').qrcode({
            text: `Name: ${name}\nEvent: ${eventname}\nRoll No: ${rollno}\nStudent ID: ${studentid}\nEmployee ID: ${employeeid}\nAddress: ${address}\nAccess: ${access}`,
            width: 100,   // Ensures that QR code is sized correctly
            height: 100   // Ensures that QR code is sized correctly
        });

        // Show download button
        downloadBadge.style.display = 'block';
    };

    if (photoFile) {
        reader.readAsDataURL(photoFile);
    }
});

// Handle badge download
downloadBadge.addEventListener('click', function () {
    const badge = document.getElementById('badge');
    
    // Convert badge to image
    htmlToImage.toPng(badge)
        .then(function (dataUrl) {
            const link = document.createElement('a');
            link.download = 'badge.png';
            link.href = dataUrl;
            link.click();
        });
});
