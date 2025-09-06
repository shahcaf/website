document.addEventListener('DOMContentLoaded', () => {
    const queryInput = document.getElementById('query');
    const locationInput = document.getElementById('location');
    const submitButton = document.getElementById('submit');
    const responseSection = document.getElementById('response');

    submitButton.addEventListener('click', handleQuery);
    queryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleQuery();
        }
    });

    async function handleQuery() {
        const query = queryInput.value.trim();
        const location = locationInput.value.trim();

        if (!query) {
            alert('Please enter a question!');
            return;
        }

        // Show loading state
        responseSection.innerHTML = `
            <div class="loading"></div>
            <p>Thinking...</p>
        `;

        try {
            // Send request to the backend
            const response = await fetch('/api/query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query,
                    location
                })
            });

            const data = await response.json();

            // Display response
            responseSection.innerHTML = `
                <div class="response-content">
                    <pre>${JSON.stringify(data, null, 2)}</pre>
                </div>
            `;
        } catch (error) {
            responseSection.innerHTML = `
                <div class="response-content">
                    <p>Error: ${error.message}</p>
                </div>
            `;
        }
    }
});
