console.log("background script");

let seconds = 0;

setInterval(() => {
    chrome.storage.sync.get('pushupsCounter', data => {
        console.log(seconds);
        if (seconds === 180) {
            let counter = data.pushupsCounter;
            if (!counter) {
                counter = {todo: 0, done: 0};
            }
            counter.todo++;
            console.log(counter.todo)

            chrome.storage.sync.set({"pushupsCounter": counter}, () => {
                seconds = 0;
                if (counter.todo % 20 === 0) {
                    chrome.notifications.create({
                        title: 'Pushups!',
                        message: 'You have ' + counter.todo + ' pushups TO DO!',
                        iconUrl: 'assets/img/stay_hard.png',
                        type: 'basic'
                    })
                }
            })
        } else {
            seconds++;
        }
    })
}, 1000)

chrome.runtime.onStartup.addListener(() => {

});