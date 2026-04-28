Learnings:
1) adding .env file alone does nothing if you are not using any backend service.
2) I used netlify functions for abstraction and to protect the API key from attackers.
3) The frontend talks with the netlify function, use the API key and contacts the Openweather Server for data.

