function uploadImage() {
    let input = document.getElementById("fileInput");

    if (input.files.length === 0) {
        alert("Please upload an image!");
        return;
    }

    let file = input.files[0];
    let formData = new FormData();
    formData.append("file", file);

    fetch("/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerHTML =
            "Disease: " + data.prediction +
            "<br>Confidence: " + (data.confidence * 100).toFixed(2) + "%";
    })
    .catch(err => {
        alert("Error: " + err);
    });
}
