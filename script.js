$(document).ready(function () {

    $('#menu-toggle').click(function () {
        $('#menu-bar').toggleClass('active');
        $('.navbar').toggleClass('active');
        $('.dashboard-content').toggleClass('active');
        $('footer').toggleClass('active');
        $('.content-area').toggleClass('active');
    });

    $('#search-icon').click(function () {
        $('#search-input').toggle();
    });

    $('#notification').click(function () {
        $('#task-menu').hide();
        $('#notification-menu').css({
            top: '45px',
            left: '80px'
        }).toggle();
    });

    $('#notification-2').click(function () {
        $('#task-menu').hide();
        $('#notification-menu').css({
            top: '45px',
            left: '120px'
        }).toggle();
    });

    $('#task').click(function () {
        $('#notification-menu').hide();
        $('#task-menu').css({
            top: '45px',
            left: '145px'
        }).toggle();
    });
});
$(document).ready(function () {
    const ctx = document.getElementById('chart');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                data: [10, 20, 30, 15, 40, 25],
                borderColor: '#ff4d4d',
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#ff4d4d'
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { x: { display: false }, y: { display: false } }
        }
    });

    const bar = document.getElementById('barChart');

    new Chart(bar, {
        type: 'bar',
        data: {
            labels: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
            datasets: [{
                data: [5, 7, 9, 10, 12, 14, 15, 13, 10, 8, 7, 6, 5, 4, 3, 2],
                backgroundColor: '#8bc34a'
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });



    /* YELLOW LINE CHART */
    const line = document.getElementById('lineChart');

    new Chart(line, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                data: [10, 7, 14, 16, 9, 7, 13],
                borderColor: '#f4b400',
                backgroundColor: 'transparent',
                tension: 0.4,
                pointRadius: 7,
                pointBorderWidth: 3,
                pointBorderColor: '#f4b400',
                pointBackgroundColor: '#fff'
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });
});
$(document).ready(function () {

    /* Doughnut */
    new Chart(document.getElementById("doughnut"), {
        type: 'doughnut',
        data: {
            labels: ["Red", "Grey", "Blue", "Purple"],
            datasets: [{
                data: [30, 50, 100, 40],
                backgroundColor: ["#F44336", "#929292", "#00aced", "#9358ac"]
            }]
        }
    });


    /* Radar */
    new Chart(document.getElementById("radar"), {
        type: 'radar',
        data: {
            labels: ["", "", "", "", "", "", ""],
            datasets: [
                {
                    label: "Data 1",
                    data: [65, 59, 90, 81, 56, 55, 40],
                    backgroundColor: "rgba(0,172,237,0.3)",
                    borderColor: "#00aced"
                },
                {
                    label: "Data 2",
                    data: [28, 48, 40, 19, 96, 27, 100],
                    backgroundColor: "rgba(139,195,74,0.3)",
                    borderColor: "#8BC34A"
                }
            ]
        }
    });


    /* Polar */
    new Chart(document.getElementById("polarArea"), {
        type: 'polarArea',
        data: {
            labels: ["A", "B", "C", "D", "E", "F"],
            datasets: [{
                data: [10, 20, 30, 40, 50, 60],
                backgroundColor: ["#8BC34A", "#C7604C", "#21323D", "#9D9B7F", "#7D4F6D", "#9358ac"]
            }]
        }
    });


    /* Pie */
    new Chart(document.getElementById("pie"), {
        type: 'pie',
        data: {
            labels: ["Chrome", "Internet Explorer", "Safari"],
            datasets: [{
                data: [30, 50, 100],
                backgroundColor: ["#ef553a", "#00aced", "#8BC34A"]
            }]
        }
    });


    /* Line */
    new Chart(document.getElementById("line1"), {
        type: 'line',
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Visitors",
                data: [20, 35, 45, 30, 10, 65, 40],
                borderColor: "#F44336",
                fill: false
            }]
        }
    });


    /* Bar */
    new Chart(document.getElementById("bar1"), {
        type: 'bar',
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [
                {
                    label: "Dataset 1",
                    data: [25, 40, 50, 65, 55, 30, 20],
                    backgroundColor: "#8BC34A"
                },
                {
                    label: "Dataset 2",
                    data: [30, 45, 55, 70, 40, 25, 15],
                    backgroundColor: "#00aced"
                }
            ]
        }
    });

});