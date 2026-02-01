
        const components = [
            { name: 'Git Operations', key: 'git' },
            { name: 'API Requests', key: 'api' },
            { name: 'Webhooks', key: 'webhooks' },
            { name: 'Issues', key: 'issues' },
            { name: 'Pull Requests', key: 'pull_requests' },
            { name: 'Actions', key: 'actions' },
            { name: 'Packages', key: 'packages' },
            { name: 'Pages', key: 'pages' },
            { name: 'Codespaces', key: 'codespaces' },
            { name: 'Copilot', key: 'copilot' }
        ];

        const refreshBtn = document.getElementById('refreshBtn');
        const statusContainer = document.getElementById('statusContainer');
        const systemStatus = document.getElementById('systemStatus');
        const systemPulse = document.getElementById('systemPulse');
        const timestampEl = document.getElementById('timestamp');

        async function fetchGitHubStatus() {
            refreshBtn.disabled = true;
            systemPulse.classList.add('loading');
            systemStatus.textContent = 'Fetching status...';
            
            statusContainer.innerHTML = '<div class="loading-state"><div class="spinner"></div><p>Connecting to GitHub Status API...</p></div>';

            try {
                // Fetch from GitHub's status API
                const response = await fetch('https://www.githubstatus.com/api/v2/status.json');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                
                // Fetch component status
                const componentsResponse = await fetch('https://www.githubstatus.com/api/v2/components.json');
                const componentsData = await componentsResponse.json();
                
                displayStatus(componentsData.components);
                updateSystemStatus(data.status);
                updateTimestamp();
                
            } catch (error) {
                console.error('Error fetching GitHub status:', error);
                statusContainer.innerHTML = `
                    <div class="error-state">
                        <h3>⚠️ Unable to fetch status</h3>
                        <p>${error.message}</p>
                        <p style="margin-top: 1rem; font-size: 0.8rem;">Please check your connection and try again.</p>
                    </div>
                `;
                systemStatus.textContent = 'Connection failed';
            } finally {
                refreshBtn.disabled = false;
                systemPulse.classList.remove('loading');
            }
        }

        function displayStatus(components) {
            statusContainer.innerHTML = '';
            
            components.forEach((component, index) => {
                const card = document.createElement('div');
                const statusClass = getStatusClass(component.status);
                const statusText = getStatusText(component.status);
                
                card.className = `status-card ${statusClass}`;
                card.style.animationDelay = `${index * 0.05}s`;
                
                card.innerHTML = `
                    <div class="status-info">
                        <h3>${component.name}</h3>
                        <p>${component.description || 'GitHub Service'}</p>
                    </div>
                    <div class="status-badge ${statusClass}">
                        ${statusText}
                    </div>
                `;
                
                statusContainer.appendChild(card);
            });
        }

        function getStatusClass(status) {
            const statusLower = status.toLowerCase();
            if (statusLower === 'operational') return 'operational';
            if (statusLower.includes('degraded') || statusLower.includes('partial')) return 'degraded';
            return 'critical';
        }

        function getStatusText(status) {
            const statusLower = status.toLowerCase();
            if (statusLower === 'operational') return 'Operational';
            if (statusLower.includes('degraded')) return 'Degraded';
            if (statusLower.includes('partial')) return 'Partial Outage';
            if (statusLower.includes('major')) return 'Major Outage';
            return status;
        }

        function updateSystemStatus(statusInfo) {
            const indicator = statusInfo.indicator;
            if (indicator === 'none') {
                systemStatus.textContent = 'All Systems Operational';
                systemPulse.style.background = 'var(--operational)';
            } else if (indicator === 'minor') {
                systemStatus.textContent = 'Minor Issues Detected';
                systemPulse.style.background = 'var(--degraded)';
            } else {
                systemStatus.textContent = 'Service Disruption';
                systemPulse.style.background = 'var(--critical)';
            }
        }

        function updateTimestamp() {
            const now = new Date();
            timestampEl.textContent = `Last Updated: ${now.toLocaleString()}`;
        }

        refreshBtn.addEventListener('click', fetchGitHubStatus);

        // Auto-fetch on load
        fetchGitHubStatus();
 