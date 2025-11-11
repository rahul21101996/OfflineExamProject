document.addEventListener("DOMContentLoaded", function(event) {


    // sidebar toggle
    const btnSidebarOpen = document.querySelector('.btn-sidebar-open');
    const btnSidebarClose = document.querySelector('.btn-sidebar-close');

    btnSidebarOpen.addEventListener('click', () => {
        document.body.classList.add('sidebar-open');
    });
    btnSidebarClose.addEventListener('click', () => {
        document.body.classList.remove('sidebar-open');
    });


});
