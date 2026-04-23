import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const path = "./data.json";

const DATES = [
{ date: "2026-01-20", commits: 5 },
{ date: "2026-01-21", commits: 5 },
{ date: "2026-01-22", commits: 5 },
{ date: "2026-01-23", commits: 5 },
{ date: "2026-01-24", commits: 5 },
{ date: "2026-01-25", commits: 5 },
{ date: "2026-01-26", commits: 5 },
{ date: "2026-01-27", commits: 5 },
{ date: "2026-01-28", commits: 5 },
{ date: "2026-01-29", commits: 5 },
{ date: "2026-01-30", commits: 5 },
{ date: "2026-01-31", commits: 5 },

{ date: "2026-02-01", commits: 5 },
{ date: "2026-02-02", commits: 5 },
{ date: "2026-02-03", commits: 5 },
{ date: "2026-02-04", commits: 5 },
{ date: "2026-02-05", commits: 5 },
{ date: "2026-02-06", commits: 5 },
{ date: "2026-02-07", commits: 5 },
{ date: "2026-02-08", commits: 5 },
{ date: "2026-02-09", commits: 5 },
{ date: "2026-02-10", commits: 5 },
{ date: "2026-02-11", commits: 5 },
{ date: "2026-02-12", commits: 5 },
{ date: "2026-02-13", commits: 5 },
{ date: "2026-02-14", commits: 5 },
{ date: "2026-02-15", commits: 5 },
{ date: "2026-02-16", commits: 5 },
{ date: "2026-02-17", commits: 5 },
{ date: "2026-02-18", commits: 5 },
{ date: "2026-02-19", commits: 5 },
{ date: "2026-02-20", commits: 5 },
{ date: "2026-02-21", commits: 5 },
{ date: "2026-02-22", commits: 5 },
{ date: "2026-02-23", commits: 5 },
{ date: "2026-02-24", commits: 5 },
{ date: "2026-02-25", commits: 5 },
{ date: "2026-02-26", commits: 5 },
{ date: "2026-02-27", commits: 5 },
{ date: "2026-02-28", commits: 5 },

{ date: "2026-03-01", commits: 5 },
{ date: "2026-03-02", commits: 5 },
{ date: "2026-03-03", commits: 5 },
{ date: "2026-03-04", commits: 5 },
{ date: "2026-03-05", commits: 20 },
{ date: "2026-03-06", commits: 15 },
{ date: "2026-03-07", commits: 17 },
{ date: "2026-03-08", commits: 5 },
{ date: "2026-03-09", commits: 10 },
{ date: "2026-03-10", commits: 18 },
{ date: "2026-03-11", commits: 5 },
{ date: "2026-03-12", commits: 5 },
{ date: "2026-03-13", commits: 5 },
{ date: "2026-03-14", commits: 17 },
{ date: "2026-03-15", commits: 5 },
{ date: "2026-03-16", commits: 5 },
{ date: "2026-03-17", commits: 5 },
{ date: "2026-03-18", commits: 15 },
{ date: "2026-03-19", commits: 12 },
{ date: "2026-03-20", commits: 19 },
{ date: "2026-03-21", commits: 5 },
{ date: "2026-03-22", commits: 5 },
{ date: "2026-03-23", commits: 5 },
{ date: "2026-03-24", commits: 5 },
{ date: "2026-03-25", commits: 5 },
{ date: "2026-03-26", commits: 5 },
{ date: "2026-03-27", commits: 14 },
{ date: "2026-03-28", commits: 15 },
{ date: "2026-03-29", commits: 10 },
{ date: "2026-03-30", commits: 15 },
{ date: "2026-03-31", commits: 18 },

{ date: "2026-04-01", commits: 14 },
{ date: "2026-04-02", commits: 11 },
{ date: "2026-04-03", commits: 18 },
{ date: "2026-04-04", commits: 12 },
{ date: "2026-04-05", commits: 19 },
{ date: "2026-04-06", commits: 15 },
{ date: "2026-04-07", commits: 10 },
{ date: "2026-04-08", commits: 17 },
{ date: "2026-04-09", commits: 13 },
{ date: "2026-04-10", commits: 20 },
{ date: "2026-04-11", commits: 16 },
{ date: "2026-04-12", commits: 11 },
{ date: "2026-04-13", commits: 18 },
{ date: "2026-04-14", commits: 12 },
{ date: "2026-04-15", commits: 19 },
{ date: "2026-04-16", commits: 14 },
{ date: "2026-04-17", commits: 10 },
{ date: "2026-04-18", commits: 17 },
{ date: "2026-04-19", commits: 13 },
{ date: "2026-04-20", commits: 20 },
{ date: "2026-04-21", commits: 15 },
{ date: "2026-04-22", commits: 12 },
];

const makeCommits = (n, date, callback) => {
  if (n === 0) return callback();

  // ✅ FIX: har commit unique hoga counter ki wajah se
  const data = { date: date, count: n };

  console.log(`Committing ${n} -> Date: ${date}`);

  jsonfile.writeFile(path, data, () => {
    simpleGit()
      .add([path])
      .commit(date, { "--date": date }, makeCommits.bind(this, --n, date, callback));
  });
};

const processAllDates = (index) => {
  if (index === DATES.length) {
    console.log("Saare commits ho gaye! Pushing...");
    return simpleGit().push();
  }

  const { date, commits } = DATES[index];
  const formattedDate = moment(date, "YYYY-MM-DD").format();

  console.log(`Date: ${date} -> ${commits} commits shuru...`);
  makeCommits(commits, formattedDate, () => processAllDates(index + 1));
};

processAllDates(0);