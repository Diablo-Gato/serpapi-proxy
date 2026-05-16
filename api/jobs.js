export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const url = new URL('https://serpapi.com/search.json');

  Object.entries(req.query).forEach(([k, v]) => {
    url.searchParams.set(k, v);
  });

  url.searchParams.set('api_key', process.env.SERP_KEY);

  const response = await fetch(url);

  const data = await response.json();

  res.status(200).json(data);
}