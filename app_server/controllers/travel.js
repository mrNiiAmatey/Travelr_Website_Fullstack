const apiBase = process.env.API_URL || `http://localhost:${process.env.PORT || 3000}/api`;
const tripsEndpoint = `${apiBase}/trips`;

/* GET travel view - pulls the trip list from our own API */
const travel = async (req, res) => {
    let trips = [];
    let message = null;

    try {
        const response = await fetch(tripsEndpoint, {
            headers: { Accept: 'application/json' }
        });
        const json = await response.json();

        if (!Array.isArray(json)) {
            message = 'API lookup error';
        } else if (!json.length) {
            message = 'No trips exist in our database!';
        } else {
            trips = json;
        }
    } catch (err) {
        console.error('Travel page could not reach the API:', err.message);
        message = 'Trips are unavailable right now. Please try again later.';
    }

    res.render('travel', { title: 'Travlr Getaways', trips, message });
};

module.exports = {
    travel
};
