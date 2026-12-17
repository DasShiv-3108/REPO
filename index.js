import jsonfile from "jsonfile";
import moment from "moment";
import { simpleGit } from "simple-git";

const path = "./data.json";

const DATES = [

    {
        "date": "2026-04-23",
        "commits": 23
    },
    {
        "date": "2026-04-24",
        "commits": 16
    },
    {
        "date": "2026-04-25",
        "commits": 22
    },
    {
        "date": "2026-04-26",
        "commits": 23
    },
    {
        "date": "2026-04-27",
        "commits": 19
    },
    {
        "date": "2026-04-28",
        "commits": 17
    },
    {
        "date": "2026-04-29",
        "commits": 21
    },
    {
        "date": "2026-04-30",
        "commits": 21
    },
    {
        "date": "2026-05-01",
        "commits": 15
    },
    {
        "date": "2026-05-02",
        "commits": 22
    },
    {
        "date": "2026-05-03",
        "commits": 19
    },
    {
        "date": "2026-05-04",
        "commits": 16
    },
    {
        "date": "2026-05-05",
        "commits": 20
    },
    {
        "date": "2026-05-06",
        "commits": 17
    },
    {
        "date": "2026-05-07",
        "commits": 25
    },
    {
        "date": "2026-05-08",
        "commits": 15
    },
    {
        "date": "2026-05-09",
        "commits": 24
    },
    {
        "date": "2026-05-10",
        "commits": 17
    },
    {
        "date": "2026-05-11",
        "commits": 16
    },
    {
        "date": "2026-05-12",
        "commits": 19
    },
    {
        "date": "2026-05-13",
        "commits": 18
    },
    {
        "date": "2026-05-14",
        "commits": 15
    },
    {
        "date": "2026-05-15",
        "commits": 22
    },
    {
        "date": "2026-05-16",
        "commits": 24
    },
    {
        "date": "2026-05-17",
        "commits": 22
    },
    {
        "date": "2026-05-18",
        "commits": 24
    },
    {
        "date": "2026-05-19",
        "commits": 17
    },
    {
        "date": "2026-05-20",
        "commits": 15
    },
    {
        "date": "2026-05-21",
        "commits": 19
    },
    {
        "date": "2026-05-22",
        "commits": 16
    },
    {
        "date": "2026-05-23",
        "commits": 20
    },
    {
        "date": "2026-05-24",
        "commits": 25
    },
    {
        "date": "2026-05-25",
        "commits": 19
    },
    {
        "date": "2026-05-26",
        "commits": 17
    },
    {
        "date": "2026-05-27",
        "commits": 20
    },
    {
        "date": "2026-05-28",
        "commits": 15
    },
    {
        "date": "2026-05-29",
        "commits": 21
    },
    {
        "date": "2026-05-30",
        "commits": 23
    },
    {
        "date": "2026-05-31",
        "commits": 17
    },
    {
        "date": "2026-06-01",
        "commits": 19
    },
    {
        "date": "2026-06-02",
        "commits": 24
    },
    {
        "date": "2026-06-03",
        "commits": 21
    },
    {
        "date": "2026-06-04",
        "commits": 24
    },
    {
        "date": "2026-06-05",
        "commits": 19
    },
    {
        "date": "2026-06-06",
        "commits": 21
    },
    {
        "date": "2026-06-07",
        "commits": 21
    },
    {
        "date": "2026-06-08",
        "commits": 23
    },
    {
        "date": "2026-06-09",
        "commits": 22
    },
    {
        "date": "2026-06-10",
        "commits": 25
    },
    {
        "date": "2026-06-11",
        "commits": 23
    },
    {
        "date": "2026-06-12",
        "commits": 16
    },
    {
        "date": "2026-06-13",
        "commits": 23
    },
    {
        "date": "2026-06-14",
        "commits": 17
    },
    {
        "date": "2026-06-15",
        "commits": 20
    },
    {
        "date": "2026-06-16",
        "commits": 23
    },
    {
        "date": "2026-06-17",
        "commits": 24
    },
    {
        "date": "2026-06-18",
        "commits": 18
    },
    {
        "date": "2026-06-19",
        "commits": 18
    },
    {
        "date": "2026-06-20",
        "commits": 18
    },
    {
        "date": "2026-06-21",
        "commits": 25
    },
    {
        "date": "2026-06-22",
        "commits": 25
    },
    {
        "date": "2026-06-23",
        "commits": 24
    },
    {
        "date": "2026-06-24",
        "commits": 21
    },
    {
        "date": "2026-06-25",
        "commits": 23
    },
    {
        "date": "2026-06-26",
        "commits": 19
    },
    {
        "date": "2026-06-27",
        "commits": 25
    },
    {
        "date": "2026-06-28",
        "commits": 19
    },
    {
        "date": "2026-06-29",
        "commits": 19
    },
    {
        "date": "2026-06-30",
        "commits": 16
    },
    {
        "date": "2026-07-01",
        "commits": 18
    },
    {
        "date": "2026-07-02",
        "commits": 23
    },
    {
        "date": "2026-07-03",
        "commits": 15
    },
    {
        "date": "2026-07-04",
        "commits": 19
    },
    {
        "date": "2026-07-05",
        "commits": 23
    },
    {
        "date": "2026-07-06",
        "commits": 25
    },
    {
        "date": "2026-07-07",
        "commits": 19
    },
    {
        "date": "2026-07-08",
        "commits": 18
    },
    {
        "date": "2026-07-09",
        "commits": 22
    },
    {
        "date": "2026-07-10",
        "commits": 16
    },
    {
        "date": "2026-07-11",
        "commits": 16
    },
    {
        "date": "2026-07-12",
        "commits": 22
    },
    {
        "date": "2026-07-13",
        "commits": 16
    },
    {
        "date": "2026-07-14",
        "commits": 20
    },
    {
        "date": "2026-07-15",
        "commits": 16
    },
    {
        "date": "2026-07-16",
        "commits": 16
    },
    {
        "date": "2026-07-17",
        "commits": 20
    },
    {
        "date": "2026-07-18",
        "commits": 16
    },
    {
        "date": "2026-07-19",
        "commits": 25
    },
    {
        "date": "2026-07-20",
        "commits": 23
    },
    {
        "date": "2026-07-21",
        "commits": 18
    },
    {
        "date": "2026-07-22",
        "commits": 23
    },
    {
        "date": "2026-07-23",
        "commits": 24
    },
    {
        "date": "2026-07-24",
        "commits": 18
    },
    {
        "date": "2026-07-25",
        "commits": 18
    },
    {
        "date": "2026-07-26",
        "commits": 20
    },
    {
        "date": "2026-07-27",
        "commits": 17
    },
    {
        "date": "2026-07-28",
        "commits": 18
    },
    {
        "date": "2026-07-29",
        "commits": 21
    },
    {
        "date": "2026-07-30",
        "commits": 25
    },
    {
        "date": "2026-07-31",
        "commits": 21
    },
    {
        "date": "2026-08-01",
        "commits": 18
    },
    {
        "date": "2026-08-02",
        "commits": 24
    },
    {
        "date": "2026-08-03",
        "commits": 16
    },
    {
        "date": "2026-08-04",
        "commits": 24
    },
    {
        "date": "2026-08-05",
        "commits": 23
    },
    {
        "date": "2026-08-06",
        "commits": 17
    },
    {
        "date": "2026-08-07",
        "commits": 18
    },
    {
        "date": "2026-08-08",
        "commits": 23
    },
    {
        "date": "2026-08-09",
        "commits": 22
    },
    {
        "date": "2026-08-10",
        "commits": 24
    },
    {
        "date": "2026-08-11",
        "commits": 20
    },
    {
        "date": "2026-08-12",
        "commits": 15
    },
    {
        "date": "2026-08-13",
        "commits": 16
    },
    {
        "date": "2026-08-14",
        "commits": 23
    },
    {
        "date": "2026-08-15",
        "commits": 24
    },
    {
        "date": "2026-08-16",
        "commits": 17
    },
    {
        "date": "2026-08-17",
        "commits": 24
    },
    {
        "date": "2026-08-18",
        "commits": 23
    },
    {
        "date": "2026-08-19",
        "commits": 18
    },
    {
        "date": "2026-08-20",
        "commits": 20
    },
    {
        "date": "2026-08-21",
        "commits": 19
    },
    {
        "date": "2026-08-22",
        "commits": 24
    },
    {
        "date": "2026-08-23",
        "commits": 23
    },
    {
        "date": "2026-08-24",
        "commits": 23
    },
    {
        "date": "2026-08-25",
        "commits": 22
    },
    {
        "date": "2026-08-26",
        "commits": 23
    },
    {
        "date": "2026-08-27",
        "commits": 19
    },
    {
        "date": "2026-08-28",
        "commits": 18
    },
    {
        "date": "2026-08-29",
        "commits": 19
    },
    {
        "date": "2026-08-30",
        "commits": 15
    },
    {
        "date": "2026-08-31",
        "commits": 19
    },
    {
        "date": "2026-09-01",
        "commits": 20
    },
    {
        "date": "2026-09-02",
        "commits": 16
    },
    {
        "date": "2026-09-03",
        "commits": 22
    },
    {
        "date": "2026-09-04",
        "commits": 22
    },
    {
        "date": "2026-09-05",
        "commits": 20
    },
    {
        "date": "2026-09-06",
        "commits": 20
    },
    {
        "date": "2026-09-07",
        "commits": 25
    },
    {
        "date": "2026-09-08",
        "commits": 21
    },
    {
        "date": "2026-09-09",
        "commits": 16
    },
    {
        "date": "2026-09-10",
        "commits": 16
    },
    {
        "date": "2026-09-11",
        "commits": 21
    },
    {
        "date": "2026-09-12",
        "commits": 22
    },
    {
        "date": "2026-09-13",
        "commits": 25
    },
    {
        "date": "2026-09-14",
        "commits": 19
    },
    {
        "date": "2026-09-15",
        "commits": 17
    },
    {
        "date": "2026-09-16",
        "commits": 22
    },
    {
        "date": "2026-09-17",
        "commits": 16
    },
    {
        "date": "2026-09-18",
        "commits": 22
    },
    {
        "date": "2026-09-19",
        "commits": 15
    },
    {
        "date": "2026-09-20",
        "commits": 19
    },
    {
        "date": "2026-09-21",
        "commits": 24
    },
    {
        "date": "2026-09-22",
        "commits": 25
    },
    {
        "date": "2026-09-23",
        "commits": 22
    },
    {
        "date": "2026-09-24",
        "commits": 21
    },
    {
        "date": "2026-09-25",
        "commits": 16
    },
    {
        "date": "2026-09-26",
        "commits": 25
    },
    {
        "date": "2026-09-27",
        "commits": 16
    },
    {
        "date": "2026-09-28",
        "commits": 17
    },
    {
        "date": "2026-09-29",
        "commits": 18
    },
    {
        "date": "2026-09-30",
        "commits": 23
    },
    {
        "date": "2026-10-01",
        "commits": 22
    },
    {
        "date": "2026-10-02",
        "commits": 19
    },
    {
        "date": "2026-10-03",
        "commits": 22
    },
    {
        "date": "2026-10-04",
        "commits": 17
    },
    {
        "date": "2026-10-05",
        "commits": 20
    },
    {
        "date": "2026-10-06",
        "commits": 16
    },
    {
        "date": "2026-10-07",
        "commits": 19
    },
    {
        "date": "2026-10-08",
        "commits": 25
    },
    {
        "date": "2026-10-09",
        "commits": 23
    },
    {
        "date": "2026-10-10",
        "commits": 21
    },
    {
        "date": "2026-10-11",
        "commits": 22
    },
    {
        "date": "2026-10-12",
        "commits": 22
    },
    {
        "date": "2026-10-13",
        "commits": 17
    },
    {
        "date": "2026-10-14",
        "commits": 21
    },
    {
        "date": "2026-10-15",
        "commits": 22
    },
    {
        "date": "2026-10-16",
        "commits": 16
    },
    {
        "date": "2026-10-17",
        "commits": 16
    },
    {
        "date": "2026-10-18",
        "commits": 16
    },
    {
        "date": "2026-10-19",
        "commits": 16
    },
    {
        "date": "2026-10-20",
        "commits": 20
    },
    {
        "date": "2026-10-21",
        "commits": 18
    },
    {
        "date": "2026-10-22",
        "commits": 17
    },
    {
        "date": "2026-10-23",
        "commits": 23
    },
    {
        "date": "2026-10-24",
        "commits": 22
    },
    {
        "date": "2026-10-25",
        "commits": 15
    },
    {
        "date": "2026-10-26",
        "commits": 24
    },
    {
        "date": "2026-10-27",
        "commits": 18
    },
    {
        "date": "2026-10-28",
        "commits": 22
    },
    {
        "date": "2026-10-29",
        "commits": 23
    },
    {
        "date": "2026-10-30",
        "commits": 24
    },
    {
        "date": "2026-10-31",
        "commits": 17
    },
    {
        "date": "2026-11-01",
        "commits": 18
    },
    {
        "date": "2026-11-02",
        "commits": 25
    },
    {
        "date": "2026-11-03",
        "commits": 20
    },
    {
        "date": "2026-11-04",
        "commits": 16
    },
    {
        "date": "2026-11-05",
        "commits": 24
    },
    {
        "date": "2026-11-06",
        "commits": 23
    },
    {
        "date": "2026-11-07",
        "commits": 17
    },
    {
        "date": "2026-11-08",
        "commits": 25
    },
    {
        "date": "2026-11-09",
        "commits": 25
    },
    {
        "date": "2026-11-10",
        "commits": 25
    },
    {
        "date": "2026-11-11",
        "commits": 16
    },
    {
        "date": "2026-11-12",
        "commits": 16
    },
    {
        "date": "2026-11-13",
        "commits": 25
    },
    {
        "date": "2026-11-14",
        "commits": 22
    },
    {
        "date": "2026-11-15",
        "commits": 17
    },
    {
        "date": "2026-11-16",
        "commits": 17
    },
    {
        "date": "2026-11-17",
        "commits": 16
    },
    {
        "date": "2026-11-18",
        "commits": 23
    },
    {
        "date": "2026-11-19",
        "commits": 16
    },
    {
        "date": "2026-11-20",
        "commits": 16
    },
    {
        "date": "2026-11-21",
        "commits": 19
    },
    {
        "date": "2026-11-22",
        "commits": 20
    },
    {
        "date": "2026-11-23",
        "commits": 25
    },
    {
        "date": "2026-11-24",
        "commits": 19
    },
    {
        "date": "2026-11-25",
        "commits": 25
    },
    {
        "date": "2026-11-26",
        "commits": 15
    },
    {
        "date": "2026-11-27",
        "commits": 20
    },
    {
        "date": "2026-11-28",
        "commits": 25
    },
    {
        "date": "2026-11-29",
        "commits": 20
    },
    {
        "date": "2026-11-30",
        "commits": 20
    },
    {
        "date": "2026-12-01",
        "commits": 17
    },
    {
        "date": "2026-12-02",
        "commits": 23
    },
    {
        "date": "2026-12-03",
        "commits": 16
    },
    {
        "date": "2026-12-04",
        "commits": 24
    },
    {
        "date": "2026-12-05",
        "commits": 25
    },
    {
        "date": "2026-12-06",
        "commits": 23
    },
    {
        "date": "2026-12-07",
        "commits": 18
    },
    {
        "date": "2026-12-08",
        "commits": 19
    },
    {
        "date": "2026-12-09",
        "commits": 19
    },
    {
        "date": "2026-12-10",
        "commits": 23
    },
    {
        "date": "2026-12-11",
        "commits": 18
    },
    {
        "date": "2026-12-12",
        "commits": 15
    },
    {
        "date": "2026-12-13",
        "commits": 16
    },
    {
        "date": "2026-12-14",
        "commits": 17
    },
    {
        "date": "2026-12-15",
        "commits": 19
    },
    {
        "date": "2026-12-16",
        "commits": 23
    },
    {
        "date": "2026-12-17",
        "commits": 15
    }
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