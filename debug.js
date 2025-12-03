const axios = require("axios");

async function main() {
  const url =
    "https://www.uitagendarotterdam.nl/umbraco/api/Entity/GetProductions?id=1083&isMobile=true&culture=nl-NL&datum=02-12-2025&p=1";

  const res = await axios.get(url);

  console.log(JSON.stringify(res.data.pagedList.items[0], null, 2));
}

main();
