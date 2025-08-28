document.getElementById('show-info').addEventListener('click', function() {
    const infoContainer = document.getElementById('info-container');
    const isHidden = infoContainer.classList.contains('hidden');
    
    if (isHidden) {
        infoContainer.classList.remove('hidden');
        this.textContent = 'Hide Details';
    } else {
        infoContainer.classList.add('hidden');
        this.textContent = 'Show Details';
    }
});