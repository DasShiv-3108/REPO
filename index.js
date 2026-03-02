import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const path = "./data.json";

// ✏️ YAHAN APNI DATES AUR COMMITS DAALO
const DATES = [
  { date: "2026-02-09", commits: 5 },
  { date: "2026-02-10", commits: 1 },
  { date: "2026-02-11", commits: 5 },
  { date: "2026-02-12", commits: 8 },
  { date: "2026-02-13", commits: 6 },
  { date: "2026-02-14", commits: 7 },
  { date: "2026-02-15", commits: 8 },
  { date: "2026-02-16", commits: 6 },
  { date: "2026-02-17", commits: 5 },
  { date: "2026-02-18", commits: 6 },
  { date: "2026-02-19", commits: 5 },

  { date: "2026-02-24", commits: 5 },
  { date: "2026-02-25", commits: 4 },
  { date: "2026-02-26", commits: 5 },
  { date: "2026-02-27", commits: 7 },
  { date: "2026-02-28", commits: 8 },
  { date: "2026-03-01", commits: 6 },
  // aur dates add karte jao...
];

const makeCommits = (n, date, callback) => {
  if (n === 0) return callback();

  const data = { date: date };
  console.log(`Committing ${n} -> Date: ${date}`);

  jsonfile.writeFile(path, data, () => {
    simpleGit()
      .add([path])
      .commit(date, { "--date": date }, makeCommits.bind(this, --n, date, callback));
  });
};

const processAllDates = (index) => {
  if (index === DATES.length) {
    console.log("✅ Saare commits ho gaye! Pushing...");
    return simpleGit().push();
  }

  const { date, commits } = DATES[index];
  const formattedDate = moment(date, "YYYY-MM-DD").format();

  console.log(`\n📅 Date: ${date} -> ${commits} commits shuru...`);
  makeCommits(commits, formattedDate, () => processAllDates(index + 1));
};

processAllDates(0);