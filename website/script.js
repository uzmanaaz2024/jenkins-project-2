function updateTimestamp() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('timestamp').textContent = now.toLocaleDateString('en-US', options);
}
// Update timestamp on page load
updateTimestamp();
// Refresh button click handler
document.getElementById('refresh-btn').addEventListener('click', function() {
    updateTimestamp();
    this.textContent = 'Updated!';
    setTimeout(() => {
        this.textContent = 'Refresh Time';
    }, 1000);
});
