
const { TwitterApi } = require('twitter-api-v2');
const config = require('./config.js');

const client = new TwitterApi(config);
const rwClient = client.readWrite;

const params = {
    q: 'nodejs',
    count: 10,
    result_type: 'recent',
    lang: 'en'
};

(async () => {
    try {
        // Optionally, get the authenticated user
        // const user = await rwClient.v2.me();
        // console.log(user);

        const searchResults = await rwClient.v1.get('search/tweets.json', params);
        for (const tweet of searchResults.statuses) {
            try {
                const response = await rwClient.v1.post('favorites/create.json', { id: tweet.id_str });
                const username = response.user.screen_name;
                const tweetId = response.id_str;
                console.log('Favorited: ', `https://twitter.com/${username}/status/${tweetId}`);
            } catch (err) {
                console.log(err[0]?.message || err);
            }
        }
    } catch (err) {
        console.log(err);
    }
})();