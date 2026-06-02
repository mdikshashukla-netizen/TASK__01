fetch("api/files.aspx")

.then(response => response.json())

.then(data => {

    const groupsContainer =
        document.getElementById("groupsContainer");

    const reportsContainer =
        document.getElementById("reportsContainer");

    // CREATE GROUP CARDS
    data.forEach(group => {

        const card =
            document.createElement("div");

        card.className = "group-card";

        card.innerHTML = `

            <div class="folder-icon">
                📁
            </div>

            <div class="group-name">
                ${group.group}
            </div>

        `;

        // CLICK EVENT
        card.addEventListener("click", () => {

            let html = `

                <button class="back-btn"
                        onclick="goBack()">

                    ← Back

                </button>

                <table>

                    <thead>

                        <tr>

                            <th>File Name</th>

                            <th>Download</th>

                        </tr>

                    </thead>

                    <tbody>

            `;

            // FILES
            group.files.forEach(file => {

                html += `

                    <tr>

                        <td>

                            📄 ${file.name}

                        </td>

                        <td>

                            <a href="${file.path}"
                               download>

                                <button class="download-btn">

                                    Download

                                </button>

                            </a>

                        </td>

                    </tr>

                `;
            });

            html += `

                    </tbody>

                </table>

            `;

            groupsContainer.style.display = "none";

            reportsContainer.innerHTML = html;

        });

        groupsContainer.appendChild(card);

    });

});

// BACK FUNCTION
function goBack(){

    location.reload();

}