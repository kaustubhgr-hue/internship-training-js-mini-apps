const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const button = form.querySelector("button");
const result = document.getElementById("result");
const cityName = document.getElementById("city-name");
const temp = document.getElementById("temp");
const statusText = document.getElementById("status");

// picks a colour for the circle: cold = blue, mild = green/yellow, hot = red
function colourFor(t) {
  if (t <= 0) return "#8fb8de";
  if (t <= 12) return "#a9d3c9";
  if (t <= 22) return "#e9d77a";
  if (t <= 32) return "#f2a65a";
  return "#e2553f";
}

function setState(state) {
  result.className = "result " + state;
}

async function getWeather(city) {
  const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);

  // wttr.in sends back a 500 (not json) when it can't find the place
  if (!res.ok) throw new Error("not found");

  const data = await res.json();
  return Number(data.current_condition[0].temp_C);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (!city) return;

  setState("loading");
  button.disabled = true;
  cityName.textContent = city;
  statusText.textContent = "checking...";

  try {
    const t = await getWeather(city);
    temp.textContent = `${t}°`;
    statusText.textContent = "current temperature, in celsius";
    document.documentElement.style.setProperty("--accent", colourFor(t));
    setState("done");
  } catch (err) {
    temp.textContent = "--°";
    statusText.textContent = "couldn't find that city. check the spelling?";
    document.documentElement.style.setProperty("--accent", "#c9c3b6");
    setState("error");
  } finally {
    button.disabled = false;
  }
});
