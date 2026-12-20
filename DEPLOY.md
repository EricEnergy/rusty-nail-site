# Deploy checklist — The Rusty Nail site (GitHub Pages)

Eric's steps (June's GitHub connection can't create repos, touch workflow
files, or upload images — same as the art site):

1. On github.com, create a new **public** repo, e.g. `rusty-nail-site`
   (no README needed). Then add it to the repos June can access
   (GitHub app settings → select repositories).
2. Tell June the repo exists — she pushes all the code/text files.
3. Create the workflow file yourself: repo → Add file → Create new file,
   name it exactly (type it, don't paste with backticks):
   .github/workflows/deploy.yml
   Paste the contents of `.github/workflows/deploy.yml` from this project
   (June will send it), commit to main.
4. Upload images yourself: repo → Add file → Upload files →
   `public/logo.png` (and later `public/staff/*.jpg` photos).
   The logo MUST go in a `public` folder in the repo.
5. Repo Settings → Pages → Source: **GitHub Actions**.
6. Wait ~2 minutes. Site lives at EricEnergy.github.io/rusty-nail-site
   (or whatever the repo is named). Every future push auto-deploys.

Note: the logo came from the @therustynailtn Instagram profile picture
(150px, upscaled + made transparent). If Tommy has the original logo
file, swap it in as public/logo.png for a crisper result.
