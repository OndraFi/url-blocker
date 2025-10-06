// function checkUrl(){

let blockedUrlsArray;
//
chrome.storage.sync.get('blockedUrls', data => {
    blockedUrlsArray = data.blockedUrls;
})

setInterval(() => {

    // console.log("ale ael");

    // if ((window.location.hostname == 'www.youtube.com'
    //         && window.location.pathname.includes('/shorts/'))
    //     || (window.location.hostname == 'www.instagram.com'
    //         && window.location.pathname.includes('/reels/'))
    //     || (window.location.hostname == 'www.facebook.com'
    //         && window.location.pathname.includes('/watch/'))) {
    //     location.replace("https://www.youtube.com/clip/Ugkxn1S3xnwfLfiddB4AnhpbUhyrc1VbJFob")
    //     // location.replace("https://www.youtube.com/shorts/wE5wQluWxKc")
    //     // location.replace("https://i0.wp.com/www.kalper.eu/wp-content/uploads/2014/02/fuck-you.jpg?w=400&ssl=1")
    //     console.log("ale ale");
    // }

    if (blockedUrlsArray) {
        for (index in blockedUrlsArray) {
            if (window.location.hostname === blockedUrlsArray[index].host
                && window.location.pathname.includes(blockedUrlsArray[index].path)) {
                // console.log("ale ale")
                location.replace("https://www.youtube.com/clip/Ugkxn1S3xnwfLfiddB4AnhpbUhyrc1VbJFob");
            }
        }
    }

}, 1000);
// }


let isCounterRunning = false; // Flag to check if the counter is already running

// setInterval(() => {
//     isCounterRunning = true; // Set the flag to true to prevent concurrent execution
//     chrome.storage.sync.get('pushupsCounter', data => {
//         let counter = data.pushupsCounter;
//         if (!counter) {
//             counter = {todo: 0, done: 0};
//         }
//         counter.todo++;
//         console.log(counter.todo)
//
//         chrome.storage.sync.set({"pushupsCounter": counter}, () => {
//             isCounterRunning = false;
//             // chrome.notifications.create({
//             //     title: 'Pushups!',
//             //     message: 'You have ' + counter.todo + 'pushups TO DO!',
//             //     iconUrl: 'assets/img/stay_hard.png',
//             //     type: 'basic'
//             // })
//         })
//     })
// }, 1000)


document.addEventListener('DOMContentLoaded', () => {
    const blockForm = document.getElementById('block-form');
    const hostInput = document.getElementById('host-input');
    const pathInput = document.getElementById('path-input');
    const blockedUrlsTable = document.getElementById('blocked-urls-table');
    const pushupsCount = document.getElementById('pushupsCount');
    const pushupsCountDone = document.getElementById('pushupsCountDone');
    const pushupButton = document.getElementById('pushupButton');

    let vid = document.getElementById("background-video");
    vid.volume = 0.2;

    chrome.storage.sync.get('blockedUrls', data => {
        if (data.blockedUrls) {
            console.log(data);
            for (index in data.blockedUrls) {

                const deleteButton = document.createElement('button');
                const tableRow = document.createElement('tr');
                const tableHost = document.createElement('td');
                const tablePath = document.createElement('td');
                const tableButton = document.createElement('td');

                deleteButton.dataset.hostname = data.blockedUrls[index].host;
                deleteButton.dataset.path = data.blockedUrls[index].path;
                deleteButton.textContent = 'Delete';

                // Attach a click event listener to the delete button
                deleteButton.addEventListener('click', () => {
                    const hostname = deleteButton.dataset.hostname;
                    const path = deleteButton.dataset.path;

                    // Remove the URL from the blockedUrls array
                    data.blockedUrls = data.blockedUrls.filter(block => {
                        return (block.hostname !== hostname && block.path !== path)
                    })

                    // Update the storage with the modified blockedUrls array
                    chrome.storage.sync.set({'blockedUrls': data.blockedUrls}, () => {
                        // Remove the URL from the displayed list
                        blockedUrlsTable.removeChild(tableRow);
                    });
                });

                tableHost.textContent = data.blockedUrls[index].host;
                tablePath.textContent = data.blockedUrls[index].path;

                tableButton.appendChild(deleteButton);
                tableRow.appendChild(tableHost);
                tableRow.appendChild(tablePath);
                tableRow.appendChild(tableButton);
                blockedUrlsTable.appendChild(tableRow);
            }
        }
    });

    blockForm.addEventListener('submit', event => {
        event.preventDefault();
        const host = hostInput.value;
        const path = pathInput.value;
        const url = {host: host, path: path}
        chrome.storage.sync.get('blockedUrls', data => {
            console.log(data);
            const blockedUrls = data.blockedUrls || [];
            const isBlocked = blockedUrls.some((urls) => {
                return urls.host === url.host && urls.path === url.path;
            });
            if (!isBlocked) {
                blockedUrls.push(url);
                chrome.storage.sync.set({"blockedUrls": blockedUrls}, () => {


                    const deleteButton = document.createElement('button');
                    const tableRow = document.createElement('tr');
                    const tableHost = document.createElement('td');
                    const tablePath = document.createElement('td');
                    const tableButton = document.createElement('td');

                    deleteButton.dataset.hostname = host;
                    deleteButton.dataset.path = path;
                    deleteButton.textContent = 'Delete';

                    // Attach a click event listener to the delete button
                    deleteButton.addEventListener('click', () => {
                        // Get the index from the data attribute
                        const hostname = deleteButton.dataset.hostname;
                        const path = deleteButton.dataset.path;

                        // Remove the URL from the blockedUrls array
                        data.blockedUrls = data.blockedUrls.filter(block => {
                            return (block.hostname !== hostname && block.path !== path)
                        })

                        // Update the storage with the modified blockedUrls array
                        chrome.storage.sync.set({'blockedUrls': data.blockedUrls}, () => {
                            // Remove the URL from the displayed list
                            blockedUrlsTable.removeChild(tableRow);
                        });
                    });

                    tableHost.textContent = host;
                    tablePath.textContent = path;

                    tableButton.appendChild(deleteButton);
                    tableRow.appendChild(tableHost);
                    tableRow.appendChild(tablePath);
                    tableRow.appendChild(tableButton);
                    blockedUrlsTable.appendChild(tableRow);


                });
            }
        });
    });

    pushupButton.addEventListener('click', () => {
        chrome.storage.sync.get('pushupsCounter', data => {
            let counter = data.pushupsCounter;
            if (!counter) {
                counter = {todo: 0, done: 0};
            }
            if (counter.todo > 0)
                counter.todo--;

            counter.done++;

            chrome.storage.sync.set({"pushupsCounter": counter}, () => {
                pushupsCount.innerText = counter.todo;
                pushupsCountDone.innerText = counter.done;
            })

        })
    })

    chrome.storage.sync.get('pushupsCounter', data => {
        let counter = data.pushupsCounter;
        if (counter) {
            pushupsCount.innerText = counter.todo;
            pushupsCountDone.innerText = counter.done;
        } else {
            counter = {todo: 0, done: 0}
            chrome.storage.sync.set({"pushupsCounter": counter}, () => {
                pushupsCount.innerText = counter.todo;
                pushupsCountDone.innerText = counter.done;
                // chrome.notifications.create({
                //     title: 'Pushups!',
                //     message: 'You have: '+ counter.todo + ' pushups TO DO!',
                //     iconUrl: 'assets/img/stay_hard.png',
                //     type: 'basic'
                // })
            })
        }
    })

    let time = 0;

    setInterval(() => {
        chrome.storage.sync.get('pushupsCounter', data => {
            let counter = data.pushupsCounter;
            if (!counter) {
                counter = {todo: 0, done: 0};
            }
            // counter.todo++;

            pushupsCount.innerText = counter.todo;
            pushupsCountDone.innerText = counter.done;

            // chrome.storage.sync.set({"pushupsCounter": counter}, () => {
            //     pushupsCount.innerText = counter.todo;
            //     pushupsCountDone.innerText = counter.done;
            //     if(time === 60){
            //         chrome.notifications.create({
            //             title: 'Pushups!',
            //             message: 'You have '+ counter.todo + 'pushups TO DO!',
            //             iconUrl: 'assets/img/stay_hard.png',
            //             type: 'basic'
            //         })
            //         time = 0;
            //     }else{
            //         time++;
            //     }
            // })
        })
    }, 500)

});
// window.addEventListener('locationchange', checkUrl());