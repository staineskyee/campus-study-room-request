# GitHub + GitHub Pages Tutorial (Beginner)

## A. Create your GitHub repository
1. Sign in at https://github.com.
2. Click the **+** button at the top-right and choose **New repository**.
3. Give it a lowercase name with hyphens, such as `campus-study-room-request`.
4. Choose **Public**.
5. Leave README, .gitignore, and license unchecked for this command-line workflow.
6. Click **Create repository**.
7. Copy the HTTPS URL shown in Quick Setup. It looks like `https://github.com/YOUR-USERNAME/campus-study-room-request.git`.

## B. Open the project in VS Code
1. Extract this ZIP.
2. Open the extracted `campus-study-room-request` folder in VS Code.
3. Choose **Terminal → New Terminal**.
4. Confirm that the terminal is in the folder containing `index.html`. You can run `pwd` and `ls` (or `dir` in Windows PowerShell).

## C. Upload your files
Run these commands one at a time in the VS Code terminal. Replace the URL with your own repository HTTPS URL.

```bash
git init
git add .
git commit -m "Build interactive study room request page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/campus-study-room-request.git
git remote -v
git push -u origin main
```

Refresh the repository's **Code** tab. Confirm that `index.html`, `style.css`, `script.js`, `README.md`, and the other project files appear.

### If you update the project later
```bash
git add .
git commit -m "Update study room request page"
git push
```

### If you get an error
- **403 / permission denied:** Confirm the remote URL using `git remote -v` and make sure the GitHub account authenticating the push has write access.
- **Remote already exists:** Run `git remote -v`. If it points to the wrong repository, use `git remote set-url origin YOUR-HTTPS-URL`.
- **Git command not found:** Install Git from https://git-scm.com/downloads, then restart VS Code.
- **Authentication prompt:** Complete GitHub's official browser sign-in flow. Never share your password or token.

## D. Publish using GitHub Pages
1. Open your repository on GitHub.
2. Click **Settings**.
3. In the left sidebar, click **Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**.
5. Under Branch, select **main** and **/(root)**.
6. Click **Save**.
7. Wait for publishing to finish. It may take several minutes (your activity sheet says up to 10 minutes).
8. Return to **Settings → Pages** and click **Visit site** when the link appears.

Your links are different:
- Repository: `https://github.com/YOUR-USERNAME/campus-study-room-request`
- Live site: `https://YOUR-USERNAME.github.io/campus-study-room-request/`

## E. Test the live website
1. Open the live URL in a private/incognito browser window.
2. Check that styling and layout load.
3. Try a blank required field; it should prompt you to complete it.
4. Choose 7 students; the project-specific validation should show an error and preserve the form values.
5. Change the group size to 1–6 and submit valid sample details; the confirmation should show at least two values you entered.
6. Test a narrow mobile width and confirm there is no horizontal scrolling.
7. Capture the screenshots listed in the activity. For the live success screenshot, keep the live URL visible in the address bar.

## F. Final ZIP submission
Your activity asks for the repository link, live Pages link, and one ZIP containing your source files, wireframe, reflection, and four screenshots. Add your actual screenshots to the `screenshots/` folder before creating your final submission ZIP.
