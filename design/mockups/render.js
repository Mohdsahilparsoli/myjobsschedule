const path = require("path");
const { chromium } = require("playwright");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const md = require("react-icons/md");

const svg = (name) => renderToStaticMarkup(createElement(md[name]));
const NAV = ["MdDashboard", "MdPerson", "MdHistory", "MdEvent", "MdCalendarMonth", "MdCategory", "MdMail", "MdAssessment"].map(svg);
const STATS = ["MdEvent", "MdGroups", "MdCategory"].map(svg);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1400, height: 1000 },
    deviceScaleFactor: 2,
  });
  await page.goto("file://" + path.join(__dirname, "screens.html"));
  await page.evaluate(
    ([nav, stats]) => {
      for (const menu of document.querySelectorAll(".nav"))
        menu.querySelectorAll("i").forEach((el, i) => (el.innerHTML = nav[i]));
      document.querySelectorAll(".dot").forEach((el, i) => (el.innerHTML = stats[i]));
    },
    [NAV, STATS]
  );
  for (const id of ["dashboard", "calendar", "appointments"]) {
    await page
      .locator("#" + id)
      .screenshot({ path: path.join(__dirname, `../../public/app-${id}.png`) });
  }
  await browser.close();
})();
