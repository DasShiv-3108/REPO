const fs = require("fs");
const moment = require("moment");
const simpleGit = require("simple-git");

const git = simpleGit();
const data = JSON.parse(fs.readFileSync("data.json", "utf8"));

(async () => {
  for (const date of Object.keys(data)) {
    const commits = data[date];

    for (let i = 0; i < commits; i++) {
      fs.writeFileSync("file.txt", Math.random().toString());

      const commitDate = moment(date)
        .hour(12)
        .minute(0)
        .second(0)
        .format();

      await git.add("./*");

      await git
        .env({
          GIT_AUTHOR_DATE: commitDate,
          GIT_COMMITTER_DATE: commitDate
        })
        .commit(`commit on ${date}`, {
          "--date": commitDate
        });
    }
  }
})();

