// Global State Management
const appState = {
    currentUser: {
        name: 'Dr. Sarah Johnson',
        role: 'doctor',
        avatar: 'SJ'
    },
    currentSection: 'dashboard',
    consultationActive: false,
    appointments: [
        {
            id: 1,
            time: '10:00 AM',
            patient: 'John Doe',
            type: 'General Consultation',
            doctor: 'Dr. Sarah Johnson',
            status: 'scheduled'
        },
        {
            id: 2,
            time: '09:30 AM',
            patient: 'Jane Smith',
            type: 'Follow-up Consultation',
            doctor: 'Dr. Michael Brown',
            status: 'completed'
        },
        {
            id: 3,
            time: '11:30 AM',
            patient: 'Robert Wilson',
            type: 'Cardiac Consultation',
            doctor: 'Dr. Emily Davis',
            status: 'pending'
        }
    ],
    medicalRecords: [
        {
            id: 1,
            patient: 'John Doe',
            type: 'Blood Test',
            date: '2024-03-15',
            doctor: 'Dr. Sarah Johnson',
            status: 'available'
        },
        {
            id: 2,
            patient: 'Jane Smith',
            type: 'X-Ray',
            date: '2024-03-14',
            doctor: 'Dr. Michael Brown',
            status: 'processing'
        },
        {
            id: 3,
            patient: 'Robert Wilson',
            type: 'ECG Report',
            date: '2024-03-13',
            doctor: 'Dr. Emily Davis',
            status: 'available'
        }
    ],
    prescriptions: [
        {
            id: 'RX001234',
            patient: 'John Doe',
            doctor: 'Dr. Sarah Johnson',
            date: '2024-03-15',
            pharmacy: 'City Medical Pharmacy',
            status: 'pending',
            medications: [
                { name: 'Amoxicillin 500mg', dosage: 'Take 3 times daily for 7 days' },
                { name: 'Paracetamol 650mg', dosage: 'Take as needed for pain (max 4 times/day)' }
            ]
        }
    ]
};

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateUserInterface();
});

// Initialize Application
function initializeApp() {
    console.log('Initializing MediConnect Virtual System...');
    
    // Set initial active section
    showSection(appState.currentSection);
    
    // Update user profile display
    updateUserProfile();
    
    // Initialize charts and statistics
    updateDashboardStats();
    
    // Set default date for appointment booking
    const today = new Date().toISOString().split('T')[0];
    const appointmentDateInput = document.getElementById('appointment-date');
    if (appointmentDateInput) {
        appointmentDateInput.value = today;
    }
    
    console.log('Application initialized successfully!');
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Role selector
    const roleSelector = document.getElementById('user-role');
    if (roleSelector) {
        roleSelector.addEventListener('change', handleRoleChange);
    }
    
    // Video control buttons
    setupVideoControls();
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Form submissions
    setupFormHandlers();
    
    // Search and filter functionality
    setupSearchAndFilters();
    
    // Button click handlers
    setupButtonHandlers();
    
    console.log('Event listeners setup completed');
}

// Navigation Handler
function handleNavigation(event) {
    event.preventDefault();
    const section = event.target.getAttribute('data-section');
    if (section) {
        showSection(section);
        updateActiveNavLink(event.target);
    }
}

// Show Section Function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        appState.currentSection = sectionId;
        
        // Load section-specific data
        loadSectionData(sectionId);
    }
}

// Update Active Navigation Link
function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Role Change Handler
function handleRoleChange(event) {
    const newRole = event.target.value;
    appState.currentUser.role = newRole;
    
    // Update user interface based on role
    updateUserInterfaceForRole(newRole);
    
    // Show appropriate dashboard content
    updateDashboardForRole(newRole);
    
    console.log(`Role changed to: ${newRole}`);
}

// Update User Interface for Role
function updateUserInterfaceForRole(role) {
    const roleSpecificElements = {
        'patient': ['appointments', 'consultations', 'records'],
        'doctor': ['appointments', 'consultations', 'records', 'prescriptions'],
        'admin': ['dashboard', 'appointments', 'consultations', 'records', 'prescriptions'],
        'pharmacist': ['prescriptions', 'records']
    };
    
    // Show/hide navigation links based on role
    document.querySelectorAll('.nav-link').forEach(link => {
        const section = link.getAttribute('data-section');
        if (roleSpecificElements[role] && roleSpecificElements[role].includes(section)) {
            link.style.display = 'block';
        } else {
            link.style.display = section === 'dashboard' ? 'block' : 'none';
        }
    });
}

// Video Controls Setup
function setupVideoControls() {
    const muteBtn = document.getElementById('mute-btn');
    const videoBtn = document.getElementById('video-btn');
    const screenShareBtn = document.getElementById('screen-share-btn');
    const endCallBtn = document.getElementById('end-call-btn');
    
    if (muteBtn) {
        muteBtn.addEventListener('click', toggleMute);
    }
    
    if (videoBtn) {
        videoBtn.addEventListener('click', toggleVideo);
    }
    
    if (screenShareBtn) {
        screenShareBtn.addEventListener('click', toggleScreenShare);
    }
    
    if (endCallBtn) {
        endCallBtn.addEventListener('click', endConsultation);
    }
}

// Video Control Functions
function toggleMute() {
    const btn = document.getElementById('mute-btn');
    const isMuted = btn.textContent === '🔇';
    btn.textContent = isMuted ? '🎤' : '🔇';
    console.log(isMuted ? 'Unmuted' : 'Muted');
}

function toggleVideo() {
    const btn = document.getElementById('video-btn');
    const isVideoOff = btn.textContent === '📹';
    btn.textContent = isVideoOff ? '📷' : '📹';
    console.log(isVideoOff ? 'Video enabled' : 'Video disabled');
}

function toggleScreenShare() {
    const btn = document.getElementById('screen-share-btn');
    const isSharing = btn.style.background === 'rgb(34, 197, 94)';
    btn.style.background = isSharing ? '' : '#22c55e';
    console.log(isSharing ? 'Screen share stopped' : 'Screen sharing started');
}

// Start New Consultation
function startNewConsultation() {
    showSection('consultations');
    appState.consultationActive = true;
    
    // Simulate consultation start
    const videoPlaceholder = document.querySelector('.video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.innerHTML = `
            <div class="video-icon">📹</div>
            <p>Consultation in progress...</p>
            <div style="margin-top: 1rem; color: #22c55e;">● Connected</div>
        `;
    }
    
    console.log('Consultation started');
}

// Start Consultation Function
function startConsultation() {
    startNewConsultation();
}

// End Consultation
function endConsultation() {
    appState.consultationActive = false;
    
    // Reset video interface
    const videoPlaceholder = document.querySelector('.video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.innerHTML = `
            <div class="video-icon">📹</div>
            <p>Click "Start Consultation" to begin video call</p>
        `;
    }
    
    // Reset video controls
    document.getElementById('mute-btn').textContent = '🎤';
    document.getElementById('video-btn').textContent = '📹';
    document.getElementById('screen-share-btn').style.background = '';
    
    console.log('Consultation ended');
    
    // Show confirmation
    showNotification('Consultation ended successfully', 'success');
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'flex';
        
        // Focus on first input
        const firstInput = modal.querySelector('input, select, textarea');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Form Handlers Setup
function setupFormHandlers() {
    // Appointment form
    const appointmentForm = document.querySelector('.appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmission);
    }
}

// Handle Appointment Submission
function handleAppointmentSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const appointmentData = {
        patientName: formData.get('patient-name') || event.target.querySelector('input[placeholder="Enter patient name"]').value,
        doctor: event.target.querySelector('select').value,
        date: event.target.querySelector('input[type="date"]').value,
        time: event.target.querySelectorAll('select')[1].value,
        type: event.target.querySelectorAll('select')[2].value
    };
    
    // Add to appointments array
    const newAppointment = {
        id: appState.appointments.length + 1,
        time: appointmentData.time,
        patient: appointmentData.patientName,
        type: appointmentData.type,
        doctor: appointmentData.doctor,
        status: 'scheduled'
    };
    
    appState.appointments.push(newAppointment);
    
    // Close modal and show success message
    closeModal('appointment-modal');
    showNotification('Appointment booked successfully!', 'success');
    
    // Reset form
    event.target.reset();
    
    // Refresh appointments display if on appointments page
    if (appState.currentSection === 'appointments') {
        loadSectionData('appointments');
    }
    
    console.log('New appointment created:', newAppointment);
}

// Search and Filter Setup
function setupSearchAndFilters() {
    // Records search
    const recordsSearch = document.querySelector('.records-search .search-input');
    if (recordsSearch) {
        recordsSearch.addEventListener('input', filterRecords);
    }
    
    // Appointment filters
    const appointmentFilters = document.querySelectorAll('.appointment-filters select, .appointment-filters input');
    appointmentFilters.forEach(filter => {
        filter.addEventListener('change', filterAppointments);
    });
}

// Filter Records Function
function filterRecords(event) {
    const searchTerm = event.target.value.toLowerCase();
    const tableRows = document.querySelectorAll('.records-table tbody tr');
    
    tableRows.forEach(row => {
        const patientName = row.cells[0].textContent.toLowerCase();
        const recordType = row.cells[1].textContent.toLowerCase();
        
        if (patientName.includes(searchTerm) || recordType.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Filter Appointments Function
function filterAppointments() {
    console.log('Filtering appointments...');
    // Implementation for appointment filtering
}

// Button Handlers Setup
function setupButtonHandlers() {
    // Action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            console.log(`Action clicked: ${action}`);
        });
    });
    
    // Record action buttons
    document.querySelectorAll('.btn-icon').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.title;
            console.log(`Record action: ${action}`);
            handleRecordAction(action, this);
        });
    });
}

// Handle Record Actions
function handleRecordAction(action, button) {
    const row = button.closest('tr');
    const patientName = row ? row.cells[0].textContent : 'Unknown';
    
    switch(action) {
        case 'View':
            showNotification(`Viewing record for ${patientName}`, 'info');
            break;
        case 'Download':
            showNotification(`Downloading record for ${patientName}`, 'info');
            break;
        case 'Share':
            showNotification(`Sharing record for ${patientName}`, 'info');
            break;
        default:
            console.log(`Unknown action: ${action}`);
    }
}

// Load Section Data
function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'dashboard':
            updateDashboardStats();
            break;
        case 'appointments':
            updateAppointmentsDisplay();
            break;
        case 'records':
            updateRecordsDisplay();
            break;
        case 'prescriptions':
            updatePrescriptionsDisplay();
            break;
        default:
            console.log(`No data loading required for section: ${sectionId}`);
    }
}

// Update Dashboard Stats
function updateDashboardStats() {
    const stats = {
        todayAppointments: appState.appointments.filter(apt => apt.status === 'scheduled').length,
        activePatients: 248,
        pendingPrescriptions: appState.prescriptions.filter(rx => rx.status === 'pending').length,
        medicalReports: appState.medicalRecords.length
    };
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('h3').textContent = stats.todayAppointments;
        statCards[1].querySelector('h3').textContent = stats.activePatients;
        statCards[2].querySelector('h3').textContent = stats.pendingPrescriptions;
        statCards[3].querySelector('h3').textContent = stats.medicalReports;
    }
}

// Update User Profile
function updateUserProfile() {
    const userNameElement = document.getElementById('user-name');
    const userAvatarElement = document.querySelector('.user-avatar');
    const roleSelector = document.getElementById('user-role');
    
    if (userNameElement) {
        userNameElement.textContent = appState.currentUser.name;
    }
    
    if (userAvatarElement) {
        userAvatarElement.textContent = appState.currentUser.avatar;
    }
    
    if (roleSelector) {
        roleSelector.value = appState.currentUser.role;
    }
}

// Update Dashboard for Role
function updateDashboardForRole(role) {
    const roleMessages = {
        'patient': 'Welcome to your patient portal',
        'doctor': 'Welcome to your medical practice dashboard',
        'admin': 'Welcome to the system administration panel',
        'pharmacist': 'Welcome to the pharmacy management system'
    };
    
    const dashboardHeader = document.querySelector('.dashboard-header h1');
    if (dashboardHeader && roleMessages[role]) {
        dashboardHeader.textContent = roleMessages[role];
    }
}

// Update Appointments Display
function updateAppointmentsDisplay() {
    console.log('Updating appointments display...');
    // Implementation for refreshing appointments grid
}

// Update Records Display
function updateRecordsDisplay() {
    console.log('Updating records display...');
    // Implementation for refreshing records table
}

// Update Prescriptions Display
function updatePrescriptionsDisplay() {
    console.log('Updating prescriptions display...');
    // Implementation for refreshing prescriptions list
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '3000',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        minWidth: '300px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
    });
    
    // Set background color based on type
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#4f46e5'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
    
    console.log(`Notification shown: ${message} (${type})`);
}

// Update User Interface
function updateUserInterface() {
    // Update timestamps
    updateTimestamps();
    
    // Update role-specific interface
    updateUserInterfaceForRole(appState.currentUser.role);
    
    // Update any dynamic content
    updateDynamicContent();
}

// Update Timestamps
function updateTimestamps() {
    const now = new Date();
    const timeElements = document.querySelectorAll('.activity-time');
    
    // Update relative timestamps
    timeElements.forEach((element, index) => {
        const hours = [2, 4, 6][index] || 1;
        element.textContent = `${hours} hours ago`;
    });
    
    // Update current date in appointment filters
    const dateInput = document.getElementById('appointment-date');
    if (dateInput && !dateInput.value) {
        dateInput.value = now.toISOString().split('T')[0];
    }
}

// Update Dynamic Content
function updateDynamicContent() {
    // Update appointment counts
    const appointmentCards = document.querySelectorAll('.appointment-card');
    console.log(`Found ${appointmentCards.length} appointment cards`);
    
    // Update prescription counts
    const prescriptionCards = document.querySelectorAll('.prescription-card');
    console.log(`Found ${prescriptionCards.length} prescription cards`);
    
    // Update medical record counts
    const recordRows = document.querySelectorAll('.records-table tbody tr');
    console.log(`Found ${recordRows.length} medical records`);
}

// Utility Functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(time) {
    return new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Data Management Functions
function addAppointment(appointmentData) {
    const newAppointment = {
        id: generateId(),
        ...appointmentData,
        status: 'scheduled',
        createdAt: new Date().toISOString()
    };
    
    appState.appointments.push(newAppointment);
    
    // Update UI if on appointments page
    if (appState.currentSection === 'appointments') {
        updateAppointmentsDisplay();
    }
    
    // Update dashboard stats
    updateDashboardStats();
    
    return newAppointment;
}

function addMedicalRecord(recordData) {
    const newRecord = {
        id: generateId(),
        ...recordData,
        createdAt: new Date().toISOString(),
        status: 'available'
    };
    
    appState.medicalRecords.push(newRecord);
    
    // Update UI if on records page
    if (appState.currentSection === 'records') {
        updateRecordsDisplay();
    }
    
    return newRecord;
}

function addPrescription(prescriptionData) {
    const newPrescription = {
        id: 'RX' + generateId().toUpperCase(),
        ...prescriptionData,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    appState.prescriptions.push(newPrescription);
    
    // Update UI if on prescriptions page
    if (appState.currentSection === 'prescriptions') {
        updatePrescriptionsDisplay();
    }
    
    return newPrescription;
}

// Search and Filter Utilities
function searchPatients(query) {
    const results = [];
    
    // Search in appointments
    appState.appointments.forEach(apt => {
        if (apt.patient.toLowerCase().includes(query.toLowerCase())) {
            results.push({
                type: 'appointment',
                data: apt
            });
        }
    });
    
    // Search in medical records
    appState.medicalRecords.forEach(record => {
        if (record.patient.toLowerCase().includes(query.toLowerCase())) {
            results.push({
                type: 'record',
                data: record
            });
        }
    });
    
    return results;
}

function filterByDateRange(items, startDate, endDate, dateField = 'date') {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return items.filter(item => {
        const itemDate = new Date(item[dateField]);
        return itemDate >= start && itemDate <= end;
    });
}

function filterByStatus(items, status) {
    return items.filter(item => item.status === status);
}

// Export/Import Functions
function exportToCSV(data, filename) {
    const headers = Object.keys(data[0] || {});
    const csvContent = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => 
                JSON.stringify(row[header] || '')
            ).join(',')
        )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    
    URL.revokeObjectURL(url);
}

function printReport(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const printContent = element.innerHTML;
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <html>
                <head>
                    <title>MediConnect Report</title>
                    <style>
                        body { font-family: Arial, sans-serif; margin: 20px; }
                        .no-print { display: none; }
                        table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                    </style>
                </head>
                <body>
                    <h1>MediConnect Virtual - Medical Report</h1>
                    <p>Generated on: ${new Date().toLocaleString()}</p>
                    <hr>
                    ${printContent}
                </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }
}

// Validation Functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function validateDate(date) {
    const inputDate = new Date(date);
    const today = new Date();
    return inputDate >= today;
}

function validateTime(time) {
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
}

// Error Handling
function handleError(error, context = 'Application') {
    console.error(`${context} Error:`, error);
    
    showNotification(
        `An error occurred in ${context}. Please try again.`, 
        'error'
    );
    
    // Log to error tracking service in production
    // errorTracker.log(error, context);
}

// Performance Monitoring
function measurePerformance(operationName, operation) {
    const startTime = performance.now();
    
    try {
        const result = operation();
        const endTime = performance.now();
        
        console.log(`${operationName} completed in ${endTime - startTime} milliseconds`);
        return result;
    } catch (error) {
        const endTime = performance.now();
        console.error(`${operationName} failed after ${endTime - startTime} milliseconds:`, error);
        throw error;
    }
}

// Local Storage Management (Note: Not available in Claude artifacts)
function saveToLocalStorage(key, data) {
    try {
        // In a real application, this would use localStorage
        console.log(`Would save to localStorage - Key: ${key}, Data:`, data);
        return true;
    } catch (error) {
        console.error('Failed to save to local storage:', error);
        return false;
    }
}

function loadFromLocalStorage(key, defaultValue = null) {
    try {
        // In a real application, this would use localStorage
        console.log(`Would load from localStorage - Key: ${key}`);
        return defaultValue;
    } catch (error) {
        console.error('Failed to load from local storage:', error);
        return defaultValue;
    }
}

// API Simulation Functions
function simulateAPICall(endpoint, data = null, delay = 1000) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`API Call to ${endpoint}:`, data);
            
            // Simulate success/failure
            const success = Math.random() > 0.1; // 90% success rate
            
            if (success) {
                resolve({
                    success: true,
                    data: data,
                    message: 'Operation completed successfully'
                });
            } else {
                reject({
                    success: false,
                    error: 'Simulated API error',
                    message: 'Please try again later'
                });
            }
        }, delay);
    });
}

// Keyboard Shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        // Check if Ctrl/Cmd key is pressed
        const isCtrlPressed = event.ctrlKey || event.metaKey;
        
        if (isCtrlPressed) {
            switch(event.key) {
                case '1':
                    event.preventDefault();
                    showSection('dashboard');
                    break;
                case '2':
                    event.preventDefault();
                    showSection('appointments');
                    break;
                case '3':
                    event.preventDefault();
                    showSection('consultations');
                    break;
                case '4':
                    event.preventDefault();
                    showSection('records');
                    break;
                case '5':
                    event.preventDefault();
                    showSection('prescriptions');
                    break;
                case 'k':
                    event.preventDefault();
                    // Focus on search input
                    const searchInput = document.querySelector('.search-input');
                    if (searchInput) {
                        searchInput.focus();
                    }
                    break;
            }
        }
        
        // ESC key to close modals
        if (event.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                closeModal(openModal.id);
            }
        }
    });
}

// Initialize keyboard shortcuts
setupKeyboardShortcuts();

// Auto-save functionality simulation
function enableAutoSave() {
    const autoSaveInterval = 30000; // 30 seconds
    
    setInterval(() => {
        if (appState.hasUnsavedChanges) {
            console.log('Auto-saving application state...');
            saveToLocalStorage('mediconnect_state', appState);
            appState.hasUnsavedChanges = false;
        }
    }, autoSaveInterval);
}

// Initialize auto-save
enableAutoSave();

// Window beforeunload event
window.addEventListener('beforeunload', function(event) {
    if (appState.hasUnsavedChanges) {
        event.preventDefault();
        event.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return event.returnValue;
    }
});

// Responsive design helpers
function handleResize() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    // Adjust interface for different screen sizes
    if (isMobile) {
        document.body.classList.add('mobile');
        document.body.classList.remove('tablet', 'desktop');
    } else if (isTablet) {
        document.body.classList.add('tablet');
        document.body.classList.remove('mobile', 'desktop');
    } else {
        document.body.classList.add('desktop');
        document.body.classList.remove('mobile', 'tablet');
    }
}

// Initialize resize handler
window.addEventListener('resize', handleResize);
handleResize(); // Call on load

// Animation utilities
function fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';
    
    const start = performance.now();
    
    function animate(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        element.style.opacity = progress;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

function slideDown(element, duration = 300) {
    element.style.maxHeight = '0';
    element.style.overflow = 'hidden';
    element.style.display = 'block';
    
    const targetHeight = element.scrollHeight + 'px';
    
    element.style.transition = `max-height ${duration}ms ease-out`;
    element.style.maxHeight = targetHeight;
    
    setTimeout(() => {
        element.style.maxHeight = '';
        element.style.overflow = '';
        element.style.transition = '';
    }, duration);
}

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Export functions for global use
window.MediConnect = {
    showSection,
    openModal,
    closeModal,
    startConsultation,
    showNotification,
    exportToCSV,
    printReport
};

console.log('MediConnect Virtual System JavaScript loaded successfully!');