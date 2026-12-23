# Piyush Kumar — Data Analytics Portfolio

A clean, fast, zero-build personal portfolio website built with plain HTML, CSS, and JavaScript.

## Folder Structure

```text
piyush-portfolio/
├── index.html                                  # Main portfolio page
├── css/styles.css                              # Editorial stylesheet & print styles
├── js/
│   ├── data.js                                 # All personal details, demo dataset & code notes
│   └── app.js                                  # Interactive workbench, filters, modals & composer
└── assets/
    ├── certificate-preview.png                 # High-res preview of 3Skill internship certificate
    ├── resume-preview.png                      # Preview image of resume PDF
    ├── Certificate-INTERN262680-Piyush-Kumar.pdf
    └── Piyush-Kumar-Resume.pdf
```

## How to Customize

Open `js/data.js` to:
- Add your real **LinkedIn** and **GitHub** URLs (`profile.links`).
- Update or add projects in `upcomingProjects` as you finish new SQL, Excel, or Power BI case studies.
- Swap the synthetic dataset in `workbench` with a real anonymized Kaggle/personal project CSV if you want.

## Preview Locally

Double-click `index.html` to open it in any browser, or run a tiny local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Free Hosting (2 Minutes)

- **GitHub Pages**: Push this folder to a repo named `piyush-portfolio`, go to **Settings → Pages → Deploy from branch (`main`)**.
- **Netlify Drop**: Drag the entire `piyush-portfolio` folder onto `app.netlify.com/drop` for an instant live URL.
- **Vercel**: Import the GitHub repo and deploy with default static settings.
