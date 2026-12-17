# Denzel Opoku — Personal Website

Static HTML/CSS/JavaScript, no build step or external frontend dependencies.

## Local preview
Run `python -m http.server 8000` in this directory and open http://localhost:8000.

## Deploy
Back up your existing repository. Copy these files into the existing GitHub Pages publishing directory, keeping its `.git` directory. Commit and push to the configured publishing branch. Keep CNAME and .nojekyll. Check HTTPS and the custom domain in GitHub Pages settings. Legacy HTML paths redirect to sections of the new homepage.

## Before publishing
- Verify rank, dates, translated job titles, skills and availability.
- Check portrait crop and mobile navigation on actual devices.
- Confirm GitHub repository visibility and LinkedIn URL.
- Submit a real test message to verify the existing FormSubmit endpoint, CAPTCHA and redirect. The endpoint is reused from the original site; no live submission was made during redesign.
- Review privacy policy for your actual service configuration and legal obligations.
- Images are resized WebP copies of selected original assets; unused originals and Git history are not included. Keep your original archive.

## Files
index.html: content and structure; styles.css: design and responsive layout; app.js: accessible mobile navigation; Media/: optimised images; privacy and success pages; legacy redirects; SEO and domain files.
