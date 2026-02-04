function getLocalTimeForTimeZone() {
    const now = new Date();
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    // Convert to the given timezone using toLocaleString
    const options = {
        timeZone: userTimeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false // 24-hour format
    };

    const formattedDateTime = new Intl.DateTimeFormat('en-GB', options).format(now);

    // Get the milliseconds separately
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    // Reformat the date to match 'YYYY-MM-DD HH:MM:SS.mmm'
    const dateParts = formattedDateTime.split(', ')[0].split('/');
    const timePart = formattedDateTime.split(', ')[1];

    const year = dateParts[2];
    const month = dateParts[1];
    const day = dateParts[0];

    return `${year}-${month}-${day}T${timePart}.${milliseconds}Z`;
}

/* const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const localTimeInUserTimeZone = getLocalTimeForTimeZone(userTimeZone);
 
console.log(`Your local time (${userTimeZone}): ${localTimeInUserTimeZone}`); */

module.exports = { getLocalTimeForTimeZone };