const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const peerServer = PeerServer({
  port: port,
  path: '/myapp', // تقدر تغير الكلمة دي لو تحب
  allow_discovery: true,
  proxied: true // مهم جداً عشان يشتغل على Render
});

console.log(`PeerServer running on port ${port}`);
