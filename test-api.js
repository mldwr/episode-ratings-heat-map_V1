async function test() {
  const mdbKey = process.env.VITE_MDBLIST_API_KEY;
  if (!mdbKey) {
    console.log("No MDBList key found in .env");
    return;
  }
  try {
    const res = await fetch(`https://api.mdblist.com/imdb/show/tt0944947/?apikey=${mdbKey}`);
    const data = await res.json();
    console.log("MDBList ratings:", JSON.stringify(data.ratings, null, 2));
  } catch (e) {
    console.error(e);
  }
}
test();