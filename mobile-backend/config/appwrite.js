const { Client, Databases, ID, Query } = require("node-appwrite");

const client = new Client();

client
  .setEndpoint("http://localhost/v1")
  .setProject("69664c5a0039b5d0496e")
  .setKey("standard_a2bcd9879770d27d3ac403a86b254dd7306d5f898225145c553a9ee256d63338730e1aa9863d845b96870ccec8d47a513ee9ae53068ebfa8f9236ec3b5ba6da8f49772f1d62e58774d7bcb0863f3ca27ed3175b05e217502879e7999456115ab580f657039d5a00101bfb646ea2bc68a6acd4edfe0ff5c6ddaefcdaee0fd14b5");

const databases = new Databases(client);

module.exports = {
  databases,
  ID,
  Query
};