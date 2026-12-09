
export function bookingNotifier(onBooking) {
    const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
    const socket = new WebSocket(`${protocol}://${window.location.host}/ws`);

    socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.type === 'booking') {
            onBooking(message.data);
        }
    };

    return () => socket.close();
}