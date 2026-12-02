
document.addEventListener("DOMContentLoaded", () => {

    // 1. ATS PROGRESS BAR ANIMATION

    const progress = document.querySelector(".progress-fill");

    if (progress) {
        const score = Number(progress.dataset.score || 0);
        const safeScore = Math.min(100, Math.max(0, score));

        progress.style.width = "0%";

        requestAnimationFrame(() => {
            setTimeout(() => {
                progress.style.width = safeScore + "%";
            }, 200);
        });
    }


    // 2. CARD ANIMATIONS

    const cards = document.querySelectorAll(
        ".step-card, .stat-card, .result-card, .visual-card"
    );

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition =
                "opacity 0.5s ease, transform 0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100);
    });


    // 3. RESUME FILE UPLOAD

    const fileInput = document.getElementById("resume");
    const dropZone = document.getElementById("dropZone");
    const fileName = document.getElementById("fileName");
    const fileHint = document.getElementById("fileHint");

    const maxFileSize = 10 * 1024 * 1024;

    if (fileInput && dropZone) {

        function showDefaultMessage() {
            fileName.textContent =
                "Drop your resume here or browse";

            fileHint.textContent =
                "PDF or DOCX · Maximum size 10 MB";
        }


        function validateFile(file) {

            if (!file) {
                showDefaultMessage();
                return false;
            }

            const extension = file.name
                .split(".")
                .pop()
                .toLowerCase();

            if (!["pdf", "docx"].includes(extension)) {
                alert("Please upload a PDF or DOCX file.");
                fileInput.value = "";
                showDefaultMessage();
                return false;
            }

            if (file.size > maxFileSize) {
                alert("File size must be less than 10 MB.");
                fileInput.value = "";
                showDefaultMessage();
                return false;
            }

            fileName.textContent = file.name;
            fileHint.textContent =
                "Resume selected successfully ✓";

            return true;
        }


        // Browse and select a file

        fileInput.addEventListener("change", () => {
            validateFile(fileInput.files[0]);
        });


        // Drag over upload area

        ["dragenter", "dragover"].forEach(eventName => {

            dropZone.addEventListener(eventName, event => {
                event.preventDefault();
                dropZone.classList.add("dragover");
            });

        });


        // Leave or drop on upload area

        ["dragleave", "drop"].forEach(eventName => {

            dropZone.addEventListener(eventName, event => {
                event.preventDefault();
                dropZone.classList.remove("dragover");
            });

        });


        // Handle dropped file

        dropZone.addEventListener("drop", event => {

            const files = event.dataTransfer.files;

            if (!files || files.length === 0) {
                return;
            }

            try {
                const transfer = new DataTransfer();
                transfer.items.add(files[0]);

                fileInput.files = transfer.files;

                validateFile(fileInput.files[0]);

            } catch (error) {
                console.error("File selection failed:", error);
                alert("Unable to select this file. Please use Browse.");
            }

        });

    }


    // 4. JOB DESCRIPTION CHARACTER COUNTER

    const jobDescription =
        document.getElementById("job_description");

    const charCount =
        document.getElementById("charCount");

    if (jobDescription && charCount) {

        function updateCount() {
            charCount.textContent =
                jobDescription.value.length + " characters";
        }

        jobDescription.addEventListener("input", updateCount);

        updateCount();
    }


    // 5. SCREENING FORM SUBMISSION

    const screeningForm =
        document.getElementById("screeningForm");

    const analyzeBtn =
        document.getElementById("analyzeBtn");

    if (screeningForm && analyzeBtn) {

        screeningForm.addEventListener("submit", event => {

            if (fileInput && fileInput.files.length === 0) {
                event.preventDefault();
                alert("Please select a resume file.");
                return;
            }

            if (
                jobDescription &&
                jobDescription.value.trim() === ""
            ) {
                event.preventDefault();
                alert("Please enter a job description.");
                return;
            }

            analyzeBtn.disabled = true;
            analyzeBtn.textContent = "Analyzing resume...";

        });

    }


    // 6. SCREENING HISTORY SEARCH

    const historySearch =
        document.getElementById("historySearch");

    const historyTable =
        document.getElementById("historyTable");

    if (historySearch && historyTable) {

        const rows =
            historyTable.querySelectorAll("tbody tr");

        historySearch.addEventListener("input", () => {

            const searchText =
                historySearch.value.trim().toLowerCase();

            rows.forEach(row => {

                const rowText =
                    row.textContent.toLowerCase();

                row.style.display =
                    rowText.includes(searchText) ? "" : "none";

            });

        });

    }


    // 7. AUTOMATIC SCROLL TO RESULTS

    const results =
        document.getElementById("results");

    if (results) {
        results.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

});
