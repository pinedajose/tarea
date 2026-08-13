<script>
    const photoInput = document.getElementById("photoInput");
    const profilePhoto = document.getElementById("profilePhoto");

    photoInput.addEventListener("change", function () {

        const file = this.files[0];

        if (file) {

            const reader = new FileReader();

            reader.onload = function (event) {
                profilePhoto.src = event.target.result;
            };

            reader.readAsDataURL(file);
        }
    });
</script>